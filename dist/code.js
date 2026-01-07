"use strict";
(() => {
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __commonJS = (cb, mod) => function __require() {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  };
  var __async = (__this, __arguments, generator) => {
    return new Promise((resolve, reject) => {
      var fulfilled = (value) => {
        try {
          step(generator.next(value));
        } catch (e) {
          reject(e);
        }
      };
      var rejected = (value) => {
        try {
          step(generator.throw(value));
        } catch (e) {
          reject(e);
        }
      };
      var step = (x) => x.done ? resolve(x.value) : Promise.resolve(x.value).then(fulfilled, rejected);
      step((generator = generator.apply(__this, __arguments)).next());
    });
  };

  // src/code.ts
  var require_code = __commonJS({
    "src/code.ts"(exports) {
      figma.showUI(__html__, {
        width: 900,
        height: 650,
        themeColors: true,
        // 창 크기 자유롭게 조절 가능하게 설정
        visible: true
      });
      figma.ui.onmessage = (msg) => __async(exports, null, function* () {
        switch (msg.type) {
          case "resize":
            const width = Math.max(400, Math.min(1400, msg.data.width));
            const height = Math.max(400, Math.min(900, msg.data.height));
            figma.ui.resize(width, height);
            break;
          case "insert-svg":
            yield insertSvgToCanvas(msg.data.svg, msg.data.title);
            break;
          case "insert-image":
            yield insertImageToCanvas(msg.data.imageData, msg.data.title, msg.data.scale);
            break;
          case "save-archive":
            yield saveToClientStorage(msg.data);
            break;
          case "load-archives":
            yield loadFromClientStorage();
            break;
          case "delete-archive":
            yield deleteFromClientStorage(msg.data.id);
            break;
          case "notify":
            figma.notify(msg.data.message, msg.data.options);
            break;
          case "close":
            figma.closePlugin();
            break;
        }
      });
      function insertSvgToCanvas(svgString, title) {
        return __async(this, null, function* () {
          try {
            let cleaned = svgString;
            cleaned = cleaned.replace(/<foreignObject[^>]*>[\s\S]*?<\/foreignObject>/gi, "");
            if (!cleaned.includes("xmlns=")) {
              cleaned = cleaned.replace("<svg", '<svg xmlns="http://www.w3.org/2000/svg"');
            }
            const node = figma.createNodeFromSvg(cleaned);
            node.name = title || "Mermaid Diagram";
            const center = figma.viewport.center;
            node.x = center.x - node.width / 2;
            node.y = center.y - node.height / 2;
            figma.currentPage.selection = [node];
            figma.viewport.scrollAndZoomIntoView([node]);
            figma.notify("SVG inserted!");
          } catch (error) {
            console.error("SVG insert error:", error);
            figma.notify("SVG failed. Try PNG instead.", { error: true });
          }
        });
      }
      function insertImageToCanvas(imageData, title, scale = 3) {
        return __async(this, null, function* () {
          var _a, _b;
          try {
            if (!imageData || imageData.length === 0) {
              figma.notify("No image data", { error: true });
              return;
            }
            const MAX_SIZE = 4 * 1024 * 1024;
            if (imageData.length > MAX_SIZE) {
              figma.notify(`Image too large (${(imageData.length / 1024 / 1024).toFixed(1)}MB). Try lower quality.`, { error: true });
              figma.ui.postMessage({ type: "image-too-large", data: { size: imageData.length, maxSize: MAX_SIZE } });
              return;
            }
            const image = figma.createImage(imageData);
            const { width, height } = yield image.getSizeAsync();
            const rect = figma.createRectangle();
            rect.resize(width / scale, height / scale);
            rect.name = title || "Mermaid Diagram";
            rect.fills = [{
              type: "IMAGE",
              scaleMode: "FILL",
              imageHash: image.hash
            }];
            const center = figma.viewport.center;
            rect.x = center.x - rect.width / 2;
            rect.y = center.y - rect.height / 2;
            figma.currentPage.selection = [rect];
            figma.viewport.scrollAndZoomIntoView([rect]);
            figma.notify("Image inserted!");
          } catch (error) {
            console.error("Image insert error:", error);
            if (((_a = error.message) == null ? void 0 : _a.includes("size")) || ((_b = error.message) == null ? void 0 : _b.includes("large"))) {
              figma.notify("Image too large. Try lower quality setting.", { error: true });
              figma.ui.postMessage({ type: "image-too-large" });
            } else {
              figma.notify("Image insert failed: " + error.message, { error: true });
            }
          }
        });
      }
      function saveToClientStorage(archiveData) {
        return __async(this, null, function* () {
          try {
            const existing = (yield figma.clientStorage.getAsync("mermaid-archives")) || [];
            const archives = Array.isArray(existing) ? existing : [];
            archives.unshift(archiveData);
            if (archives.length > 50)
              archives.pop();
            yield figma.clientStorage.setAsync("mermaid-archives", archives);
            figma.ui.postMessage({ type: "archives-saved", data: archives });
            figma.notify("Saved!");
          } catch (error) {
            console.error("Save error:", error);
          }
        });
      }
      function loadFromClientStorage() {
        return __async(this, null, function* () {
          try {
            const archives = (yield figma.clientStorage.getAsync("mermaid-archives")) || [];
            figma.ui.postMessage({ type: "archives-loaded", data: archives });
          } catch (error) {
            figma.ui.postMessage({ type: "archives-loaded", data: [] });
          }
        });
      }
      function deleteFromClientStorage(id) {
        return __async(this, null, function* () {
          try {
            const archives = (yield figma.clientStorage.getAsync("mermaid-archives")) || [];
            const filtered = archives.filter((a) => a.id !== id);
            yield figma.clientStorage.setAsync("mermaid-archives", filtered);
            figma.ui.postMessage({ type: "archives-loaded", data: filtered });
            figma.notify("Deleted");
          } catch (error) {
            console.error("Delete error:", error);
          }
        });
      }
    }
  });
  require_code();
})();
