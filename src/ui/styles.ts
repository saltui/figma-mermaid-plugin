export const styles = `
  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  body {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    font-size: 13px;
    color: #333;
    background: #fff;
  }

  .app {
    display: flex;
    flex-direction: column;
    height: 100vh;
  }

  /* Header */
  .header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 16px;
    border-bottom: 1px solid #e5e5e5;
    flex-shrink: 0;
  }

  .header-title {
    font-size: 14px;
    font-weight: 600;
  }

  .tabs {
    display: flex;
    gap: 4px;
  }

  .tab {
    padding: 6px 14px;
    border: none;
    background: #f5f5f5;
    color: #666;
    font-size: 12px;
    cursor: pointer;
    border-radius: 6px;
  }

  .tab:hover {
    background: #eee;
  }

  .tab.active {
    background: #333;
    color: #fff;
  }

  /* Main */
  .main {
    display: flex;
    flex: 1;
    min-height: 0;
  }

  /* Editor */
  .editor-panel {
    width: 400px;
    display: flex;
    flex-direction: column;
    border-right: 1px solid #e5e5e5;
    flex-shrink: 0;
  }

  .editor-header {
    padding: 12px 16px;
    border-bottom: 1px solid #e5e5e5;
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-shrink: 0;
  }

  .editor-label {
    font-size: 11px;
    font-weight: 600;
    color: #999;
    text-transform: uppercase;
  }

  .example-select {
    padding: 4px 8px;
    border: 1px solid #ddd;
    border-radius: 4px;
    font-size: 11px;
    background: #fff;
    cursor: pointer;
  }

  .code-editor {
    flex: 1;
    width: 100%;
    padding: 16px;
    border: none;
    font-family: 'Monaco', 'Menlo', monospace;
    font-size: 12px;
    line-height: 1.5;
    resize: none;
    outline: none;
  }

  /* Preview */
  .preview-panel {
    flex: 1;
    display: flex;
    flex-direction: column;
    min-width: 0;
    background: #fafafa;
  }

  .preview-header {
    padding: 12px 16px;
    border-bottom: 1px solid #e5e5e5;
    background: #fff;
    flex-shrink: 0;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .preview-status {
    font-size: 11px;
    color: #999;
  }

  .preview-wrapper {
    flex: 1;
    overflow: auto;
    padding: 24px;
  }

  .preview-content {
    background: #fff;
    border-radius: 8px;
    box-shadow: 0 2px 8px rgba(0,0,0,0.08);
    padding: 24px;
    display: inline-block;
    min-width: 100%;
  }

  .preview-content svg {
    display: block;
    margin: 0 auto;
  }

  .preview-error {
    color: #e53935;
    padding: 16px;
    background: #ffebee;
    border-radius: 8px;
  }

  /* Action Bar */
  .action-bar {
    display: flex;
    justify-content: space-between;
    padding: 12px 16px;
    border-top: 1px solid #e5e5e5;
    background: #fff;
    flex-shrink: 0;
  }

  .btn {
    padding: 8px 16px;
    border: none;
    border-radius: 6px;
    font-size: 13px;
    font-weight: 500;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }

  .btn-secondary {
    background: #f5f5f5;
    color: #333;
  }

  .btn-secondary:hover {
    background: #eee;
  }

  .btn-primary {
    background: #18a0fb;
    color: #fff;
  }

  .btn-primary:hover {
    background: #0d8de5;
  }

  .btn-group {
    display: flex;
    gap: 8px;
  }

  /* Archives */
  .archives-panel {
    flex: 1;
    display: flex;
    flex-direction: column;
  }

  .archives-header {
    padding: 16px;
    border-bottom: 1px solid #e5e5e5;
  }

  .archives-title {
    font-size: 14px;
    font-weight: 600;
  }

  .archives-list {
    flex: 1;
    overflow-y: auto;
    padding: 16px;
  }

  .archive-card {
    background: #fff;
    border: 1px solid #e5e5e5;
    border-radius: 8px;
    padding: 16px;
    margin-bottom: 12px;
    cursor: pointer;
  }

  .archive-card:hover {
    border-color: #18a0fb;
  }

  .archive-card-header {
    display: flex;
    justify-content: space-between;
    margin-bottom: 8px;
  }

  .archive-title {
    font-weight: 600;
  }

  .archive-date {
    font-size: 11px;
    color: #999;
  }

  .archive-memo {
    font-size: 12px;
    color: #666;
    margin-bottom: 8px;
  }

  .archive-code {
    font-size: 11px;
    color: #999;
    font-family: monospace;
    background: #f5f5f5;
    padding: 8px;
    border-radius: 4px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .archive-actions {
    display: flex;
    gap: 8px;
    margin-top: 12px;
  }

  .archive-btn {
    flex: 1;
    padding: 6px;
    font-size: 12px;
  }

  .archives-empty {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    color: #999;
  }

  /* Modal */
  .modal-overlay {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0,0,0,0.4);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 100;
  }

  .modal {
    background: #fff;
    border-radius: 8px;
    width: 360px;
    box-shadow: 0 4px 20px rgba(0,0,0,0.15);
  }

  .modal-header {
    padding: 16px;
    border-bottom: 1px solid #e5e5e5;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .modal-title {
    font-weight: 600;
  }

  .modal-close {
    background: none;
    border: none;
    font-size: 18px;
    cursor: pointer;
    color: #999;
  }

  .modal-body {
    padding: 16px;
  }

  .form-group {
    margin-bottom: 16px;
  }

  .form-label {
    display: block;
    font-size: 12px;
    font-weight: 500;
    margin-bottom: 6px;
    color: #666;
  }

  .form-input {
    width: 100%;
    padding: 8px 12px;
    border: 1px solid #ddd;
    border-radius: 6px;
    font-size: 13px;
  }

  .form-input:focus {
    outline: none;
    border-color: #18a0fb;
  }

  .form-textarea {
    min-height: 80px;
    resize: vertical;
  }

  .modal-footer {
    padding: 16px;
    border-top: 1px solid #e5e5e5;
    display: flex;
    justify-content: flex-end;
    gap: 8px;
  }

  /* Insert Group - 품질 선택 + 버튼 */
  .insert-group {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .quality-select {
    padding: 8px 12px;
    border: 1px solid #ddd;
    border-radius: 6px;
    font-size: 12px;
    background: #fff;
    cursor: pointer;
    min-width: 140px;
  }

  .quality-select:focus {
    outline: none;
    border-color: #18a0fb;
  }

  .btn:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  /* 창 크기 조절 핸들 */
  .resize-handle {
    position: fixed;
    bottom: 0;
    right: 0;
    width: 16px;
    height: 16px;
    cursor: nwse-resize;
    background: linear-gradient(135deg, transparent 50%, #ccc 50%, #ccc 60%, transparent 60%, transparent 70%, #ccc 70%, #ccc 80%, transparent 80%);
    z-index: 1000;
  }

  .resize-handle:hover {
    background: linear-gradient(135deg, transparent 50%, #18a0fb 50%, #18a0fb 60%, transparent 60%, transparent 70%, #18a0fb 70%, #18a0fb 80%, transparent 80%);
  }
`;
