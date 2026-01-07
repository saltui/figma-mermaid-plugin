// Figma Plugin Code
figma.showUI(__html__, {
  width: 900,
  height: 650,
  themeColors: true,
  // 창 크기 자유롭게 조절 가능하게 설정
  visible: true
});

// 메시지 핸들러
figma.ui.onmessage = async (msg: { type: string; data?: any }) => {
  switch (msg.type) {
    case 'resize':
      // UI에서 창 크기 조절 요청
      const width = Math.max(400, Math.min(1400, msg.data.width));
      const height = Math.max(400, Math.min(900, msg.data.height));
      figma.ui.resize(width, height);
      break;

    case 'insert-svg':
      await insertSvgToCanvas(msg.data.svg, msg.data.title);
      break;

    case 'insert-image':
      await insertImageToCanvas(msg.data.imageData, msg.data.title, msg.data.scale);
      break;

    case 'save-archive':
      await saveToClientStorage(msg.data);
      break;

    case 'load-archives':
      await loadFromClientStorage();
      break;

    case 'delete-archive':
      await deleteFromClientStorage(msg.data.id);
      break;

    case 'notify':
      figma.notify(msg.data.message, msg.data.options);
      break;

    case 'close':
      figma.closePlugin();
      break;
  }
};

// Insert SVG - minimal cleaning to preserve diagram
async function insertSvgToCanvas(svgString: string, title: string) {
  try {
    // Only remove truly problematic elements
    let cleaned = svgString;

    // Remove HTML foreignObject (not supported)
    cleaned = cleaned.replace(/<foreignObject[^>]*>[\s\S]*?<\/foreignObject>/gi, '');

    // Fix: ensure SVG has xmlns
    if (!cleaned.includes('xmlns=')) {
      cleaned = cleaned.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"');
    }

    const node = figma.createNodeFromSvg(cleaned);
    node.name = title || 'Mermaid Diagram';

    const center = figma.viewport.center;
    node.x = center.x - node.width / 2;
    node.y = center.y - node.height / 2;

    figma.currentPage.selection = [node];
    figma.viewport.scrollAndZoomIntoView([node]);
    figma.notify('SVG inserted!');
  } catch (error: any) {
    console.error('SVG insert error:', error);
    figma.notify('SVG failed. Try PNG instead.', { error: true });
  }
}

// Insert PNG image - 용량 제한 해결을 위한 개선
async function insertImageToCanvas(imageData: Uint8Array, title: string, scale: number = 3) {
  try {
    if (!imageData || imageData.length === 0) {
      figma.notify('No image data', { error: true });
      return;
    }

    // 이미지 용량 체크 (Figma 제한: 약 4MB)
    const MAX_SIZE = 4 * 1024 * 1024; // 4MB
    if (imageData.length > MAX_SIZE) {
      figma.notify(`Image too large (${(imageData.length / 1024 / 1024).toFixed(1)}MB). Try lower quality.`, { error: true });
      figma.ui.postMessage({ type: 'image-too-large', data: { size: imageData.length, maxSize: MAX_SIZE } });
      return;
    }

    const image = figma.createImage(imageData);
    const { width, height } = await image.getSizeAsync();

    const rect = figma.createRectangle();
    // scale에 맞게 조정 (렌더링 시 scale배로 그렸으므로 나눠줌)
    rect.resize(width / scale, height / scale);
    rect.name = title || 'Mermaid Diagram';

    rect.fills = [{
      type: 'IMAGE',
      scaleMode: 'FILL',
      imageHash: image.hash
    }];

    const center = figma.viewport.center;
    rect.x = center.x - rect.width / 2;
    rect.y = center.y - rect.height / 2;

    figma.currentPage.selection = [rect];
    figma.viewport.scrollAndZoomIntoView([rect]);
    figma.notify('Image inserted!');
  } catch (error: any) {
    console.error('Image insert error:', error);
    // 더 구체적인 에러 메시지
    if (error.message?.includes('size') || error.message?.includes('large')) {
      figma.notify('Image too large. Try lower quality setting.', { error: true });
      figma.ui.postMessage({ type: 'image-too-large' });
    } else {
      figma.notify('Image insert failed: ' + error.message, { error: true });
    }
  }
}

async function saveToClientStorage(archiveData: any) {
  try {
    const existing = await figma.clientStorage.getAsync('mermaid-archives') || [];
    const archives = Array.isArray(existing) ? existing : [];
    archives.unshift(archiveData);
    if (archives.length > 50) archives.pop();
    await figma.clientStorage.setAsync('mermaid-archives', archives);
    figma.ui.postMessage({ type: 'archives-saved', data: archives });
    figma.notify('Saved!');
  } catch (error) {
    console.error('Save error:', error);
  }
}

async function loadFromClientStorage() {
  try {
    const archives = await figma.clientStorage.getAsync('mermaid-archives') || [];
    figma.ui.postMessage({ type: 'archives-loaded', data: archives });
  } catch (error) {
    figma.ui.postMessage({ type: 'archives-loaded', data: [] });
  }
}

async function deleteFromClientStorage(id: string) {
  try {
    const archives = await figma.clientStorage.getAsync('mermaid-archives') || [];
    const filtered = archives.filter((a: any) => a.id !== id);
    await figma.clientStorage.setAsync('mermaid-archives', filtered);
    figma.ui.postMessage({ type: 'archives-loaded', data: filtered });
    figma.notify('Deleted');
  } catch (error) {
    console.error('Delete error:', error);
  }
}
