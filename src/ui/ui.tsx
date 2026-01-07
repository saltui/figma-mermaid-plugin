import React, { useState, useEffect, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import mermaid from 'mermaid';
import { styles } from './styles';
import { Archive, Tab } from './types';

const defaultCode = `flowchart LR
    A[📱 권한 허용 페이지] --> B{유저 선택}
    B -->|허용 클릭| C[⚙️ System: 설정 ON 저장]
    B -->|허용 안함| D[⚙️ System: 설정 OFF 저장]
    C --> E[📱 홈 화면]
    D --> E

    style A fill:#FFF3E0,stroke:#FFB74D,color:#5D4037
    style B fill:#F3E5F5,stroke:#CE93D8,color:#7B1FA2
    style C fill:#E8F5E9,stroke:#81C784,color:#2E7D32
    style D fill:#E0F7FA,stroke:#4DD0E1,color:#00838F
    style E fill:#FFF3E0,stroke:#FFB74D,color:#5D4037`;

const exampleCodes: Record<string, string> = {
  flowchart: defaultCode,
  sequence: `sequenceDiagram
    participant U as 👤 User
    participant S as 🖥️ Server
    participant D as 💾 Database
    U->>S: Request
    S->>D: Query
    D-->>S: Result
    S-->>U: Response`,
  class: `classDiagram
    class Animal {
        +String name
        +makeSound()
    }
    class Dog {
        +bark()
    }
    Animal <|-- Dog`
};

// Mermaid 초기화 - 예쁜 스타일
mermaid.initialize({
  startOnLoad: false,
  securityLevel: 'loose',
  theme: 'base',
  themeVariables: {
    primaryColor: '#FFF3E0',
    primaryTextColor: '#5D4037',
    primaryBorderColor: '#FFB74D',
    secondaryColor: '#E8F5E9',
    secondaryTextColor: '#2E7D32',
    secondaryBorderColor: '#81C784',
    tertiaryColor: '#E3F2FD',
    tertiaryTextColor: '#1565C0',
    tertiaryBorderColor: '#64B5F6',
    lineColor: '#78909C',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    fontSize: '14px',
  },
  flowchart: {
    curve: 'basis',
    padding: 20,
    nodeSpacing: 50,
    rankSpacing: 50,
    htmlLabels: true,
  }
});

const App: React.FC = () => {
  const [code, setCode] = useState(defaultCode);
  const [currentTab, setCurrentTab] = useState<Tab>('editor');
  const [archives, setArchives] = useState<Archive[]>([]);
  const [showSaveModal, setShowSaveModal] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const renderIdRef = useRef(0);

  useEffect(() => {
    parent.postMessage({ pluginMessage: { type: 'load-archives' } }, '*');
  }, []);

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      const msg = event.data.pluginMessage;
      if (!msg) return;
      if (msg.type === 'archives-loaded' || msg.type === 'archives-saved') {
        setArchives(msg.data || []);
      }
    };
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  // Mermaid 렌더링
  useEffect(() => {
    const render = async () => {
      if (!previewRef.current || !code.trim()) return;

      setError(null);
      try {
        renderIdRef.current += 1;
        const id = `mermaid-${renderIdRef.current}`;
        const { svg } = await mermaid.render(id, code.trim());

        if (previewRef.current) {
          previewRef.current.innerHTML = svg;
        }
      } catch (err: any) {
        setError(err.message || 'Render error');
        if (previewRef.current) {
          previewRef.current.innerHTML = '';
        }
      }
    };

    const timeout = setTimeout(render, 300);
    return () => clearTimeout(timeout);
  }, [code]);

  // 캡처 방식으로 PNG 생성
  const handleInsertPng = async () => {
    if (!previewRef.current) return;

    const svgEl = previewRef.current.querySelector('svg');
    if (!svgEl) return;

    try {
      // getBBox로 실제 콘텐츠 영역 계산
      const bbox = svgEl.getBBox();
      const padding = 60; // 충분한 패딩

      // 콘텐츠 기반 크기 계산
      const contentWidth = bbox.width + padding * 2;
      const contentHeight = bbox.height + padding * 2;
      const viewBoxX = bbox.x - padding;
      const viewBoxY = bbox.y - padding;

      // SVG 복제
      const clonedSvg = svgEl.cloneNode(true) as SVGSVGElement;

      // 새로운 viewBox와 크기 설정
      clonedSvg.setAttribute('viewBox', `${viewBoxX} ${viewBoxY} ${contentWidth} ${contentHeight}`);
      clonedSvg.setAttribute('width', String(contentWidth));
      clonedSvg.setAttribute('height', String(contentHeight));
      clonedSvg.setAttribute('xmlns', 'http://www.w3.org/2000/svg');

      // 스타일 요소 유지 확인
      const styleEl = clonedSvg.querySelector('style');
      if (!styleEl) {
        const originalStyle = svgEl.querySelector('style');
        if (originalStyle) {
          clonedSvg.insertBefore(originalStyle.cloneNode(true), clonedSvg.firstChild);
        }
      }

      const svgString = new XMLSerializer().serializeToString(clonedSvg);

      // 고해상도 캔버스
      const scale = 3;
      const canvas = document.createElement('canvas');
      canvas.width = Math.ceil(contentWidth * scale);
      canvas.height = Math.ceil(contentHeight * scale);

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // 흰색 배경
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // SVG를 Base64로 인코딩
      const svgBase64 = btoa(unescape(encodeURIComponent(svgString)));
      const dataUrl = `data:image/svg+xml;base64,${svgBase64}`;

      const img = new Image();
      img.onload = () => {
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

        canvas.toBlob((blob) => {
          if (!blob) return;
          blob.arrayBuffer().then((buffer) => {
            parent.postMessage({
              pluginMessage: {
                type: 'insert-image',
                data: { imageData: new Uint8Array(buffer), title: 'Mermaid Diagram' }
              }
            }, '*');
          });
        }, 'image/png', 1.0);
      };

      img.onerror = () => console.error('Image load failed');
      img.src = dataUrl;
    } catch (err) {
      console.error('PNG error:', err);
    }
  };

  const handleSave = (title: string, memo: string) => {
    const archive: Archive = {
      id: Date.now().toString(),
      title,
      code,
      memo,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    parent.postMessage({
      pluginMessage: { type: 'save-archive', data: archive }
    }, '*');
    setShowSaveModal(false);
  };

  const handleLoadArchive = (archive: Archive) => {
    setCode(archive.code);
    setCurrentTab('editor');
  };

  const handleDeleteArchive = (id: string) => {
    if (confirm('Delete this archive?')) {
      parent.postMessage({
        pluginMessage: { type: 'delete-archive', data: { id } }
      }, '*');
    }
  };

  const handleExampleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const key = e.target.value;
    if (key && exampleCodes[key]) {
      setCode(exampleCodes[key]);
    }
    e.target.value = '';
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('ko-KR', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="app">
      <style>{styles}</style>

      <header className="header">
        <span className="header-title">Mermaid Diagram</span>
        <div className="tabs">
          <button
            className={`tab ${currentTab === 'editor' ? 'active' : ''}`}
            onClick={() => setCurrentTab('editor')}
          >
            Editor
          </button>
          <button
            className={`tab ${currentTab === 'archives' ? 'active' : ''}`}
            onClick={() => setCurrentTab('archives')}
          >
            Archives ({archives.length})
          </button>
        </div>
      </header>

      {currentTab === 'editor' ? (
        <>
          <main className="main">
            <div className="editor-panel">
              <div className="editor-header">
                <span className="editor-label">Code</span>
                <select className="example-select" onChange={handleExampleChange} defaultValue="">
                  <option value="" disabled>Examples</option>
                  <option value="flowchart">Flowchart</option>
                  <option value="sequence">Sequence</option>
                  <option value="class">Class</option>
                </select>
              </div>
              <textarea
                className="code-editor"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="Enter Mermaid code..."
                spellCheck={false}
              />
            </div>

            <div className="preview-panel">
              <div className="preview-header">
                <span className="preview-status">
                  {error ? '❌ Error' : '✓ Preview'}
                </span>
              </div>
              <div className="preview-wrapper">
                {error ? (
                  <div className="preview-error">{error}</div>
                ) : (
                  <div className="preview-content" ref={previewRef} />
                )}
              </div>
            </div>
          </main>

          <div className="action-bar">
            <button className="btn btn-secondary" onClick={() => setShowSaveModal(true)}>
              💾 Save
            </button>
            <button className="btn btn-primary" onClick={handleInsertPng}>
              📥 Insert to Figma
            </button>
          </div>
        </>
      ) : (
        <div className="archives-panel">
          <div className="archives-header">
            <span className="archives-title">Saved Diagrams</span>
          </div>
          {archives.length === 0 ? (
            <div className="archives-empty">
              <p>No saved diagrams</p>
            </div>
          ) : (
            <div className="archives-list">
              {archives.map(archive => (
                <div key={archive.id} className="archive-card" onClick={() => handleLoadArchive(archive)}>
                  <div className="archive-card-header">
                    <span className="archive-title">{archive.title}</span>
                    <span className="archive-date">{formatDate(archive.createdAt)}</span>
                  </div>
                  {archive.memo && <p className="archive-memo">{archive.memo}</p>}
                  <div className="archive-code">{archive.code.split('\n')[0]}...</div>
                  <div className="archive-actions">
                    <button
                      className="btn btn-secondary archive-btn"
                      onClick={(e) => { e.stopPropagation(); handleLoadArchive(archive); }}
                    >
                      Load
                    </button>
                    <button
                      className="btn btn-secondary archive-btn"
                      onClick={(e) => { e.stopPropagation(); handleDeleteArchive(archive.id); }}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {showSaveModal && (
        <SaveModal onClose={() => setShowSaveModal(false)} onSave={handleSave} />
      )}
    </div>
  );
};

const SaveModal: React.FC<{
  onClose: () => void;
  onSave: (title: string, memo: string) => void;
}> = ({ onClose, onSave }) => {
  const [title, setTitle] = useState(`Diagram ${new Date().toLocaleDateString('ko-KR')}`);
  const [memo, setMemo] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim()) {
      onSave(title.trim(), memo.trim());
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <span className="modal-title">Save Diagram</span>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            <div className="form-group">
              <label className="form-label">Title</label>
              <input
                type="text"
                className="form-input"
                value={title}
                onChange={e => setTitle(e.target.value)}
                autoFocus
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Memo</label>
              <textarea
                className="form-input form-textarea"
                value={memo}
                onChange={e => setMemo(e.target.value)}
                placeholder="Optional notes..."
              />
            </div>
          </div>
          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary">Save</button>
          </div>
        </form>
      </div>
    </div>
  );
};

const container = document.getElementById('root');
if (container) {
  createRoot(container).render(<App />);
}
