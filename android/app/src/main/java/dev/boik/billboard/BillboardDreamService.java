package dev.boik.billboard;

import android.content.res.AssetManager;
import android.net.Uri;
import android.service.dreams.DreamService;
import android.view.KeyEvent;
import android.webkit.MimeTypeMap;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import java.io.InputStream;

/**
 * Android TV DreamService (Screensaver) for TV Billboard.
 * 
 * This service displays the billboard web app as an interactive screensaver.
 * Users can navigate with D-Pad to switch slides, scroll content, etc.
 * 
 * To enable: Settings > Device Preferences > Screen saver > TV Billboard
 */
public class BillboardDreamService extends DreamService {
    private WebView webView;

    // Base URL for resolving relative paths (/_next/static/... etc)
    private static final String BASE_URL = "file:///android_asset/public/";

    @Override
    public void onAttachedToWindow() {
        super.onAttachedToWindow();

        // Enable interactivity - allows D-Pad navigation without dismissing
        setInteractive(true);
        
        // Fullscreen immersive mode
        setFullscreen(true);
        
        // Keep screen bright for billboard display
        setScreenBright(true);

        // Create and configure WebView
        webView = new WebView(this);
        configureWebView();

        // Load from file:// with proper base URL for asset resolution
        webView.loadUrl(BASE_URL + "index.html");

        setContentView(webView);
    }

    private void configureWebView() {
        WebSettings settings = webView.getSettings();
        
        // Enable JavaScript (required for React/Next.js)
        settings.setJavaScriptEnabled(true);
        
        // Enable DOM storage for local storage/session storage
        settings.setDomStorageEnabled(true);
        
        // Allow media playback without user gesture (for video slides)
        settings.setMediaPlaybackRequiresUserGesture(false);
        
        // Allow file access - CRITICAL for loading assets
        settings.setAllowFileAccess(true);
        settings.setAllowContentAccess(true);
        settings.setAllowFileAccessFromFileURLs(true);
        settings.setAllowUniversalAccessFromFileURLs(true);
        
        // Optimize for TV display
        settings.setLoadWithOverviewMode(true);
        settings.setUseWideViewPort(true);
        
        // Disable zoom controls (not needed on TV)
        settings.setSupportZoom(false);
        settings.setBuiltInZoomControls(false);
        settings.setDisplayZoomControls(false);

        final AssetManager assetManager = getAssets();

        // Intercept requests and serve from assets/public/
        webView.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                Uri uri = request.getUrl();
                String path = uri.getPath();
                
                // Handle absolute paths like /_next/static/... or /backgrounds/...
                if (path != null && path.startsWith("/")) {
                    try {
                        // Remove leading slash and prepend public/
                        String assetPath = "public" + path;
                        InputStream inputStream = assetManager.open(assetPath);
                        
                        // Determine MIME type
                        String mimeType = getMimeType(path);
                        
                        return new WebResourceResponse(mimeType, "UTF-8", inputStream);
                    } catch (Exception e) {
                        // Asset not found, let WebView handle it
                    }
                }
                return super.shouldInterceptRequest(view, request);
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                return false; // Let WebView handle all requests
            }
            
            private String getMimeType(String path) {
                String extension = MimeTypeMap.getFileExtensionFromUrl(path);
                if (extension == null || extension.isEmpty()) {
                    // Handle paths without extension or special cases
                    if (path.endsWith(".js")) return "application/javascript";
                    if (path.endsWith(".css")) return "text/css";
                    if (path.endsWith(".html")) return "text/html";
                    if (path.endsWith(".json")) return "application/json";
                    if (path.endsWith(".woff2")) return "font/woff2";
                    if (path.endsWith(".woff")) return "font/woff";
                    if (path.endsWith(".ttf")) return "font/ttf";
                    if (path.endsWith(".svg")) return "image/svg+xml";
                    if (path.endsWith(".png")) return "image/png";
                    if (path.endsWith(".jpg") || path.endsWith(".jpeg")) return "image/jpeg";
                    if (path.endsWith(".webp")) return "image/webp";
                    if (path.endsWith(".ico")) return "image/x-icon";
                    return "application/octet-stream";
                }
                String mimeType = MimeTypeMap.getSingleton().getMimeTypeFromExtension(extension);
                return mimeType != null ? mimeType : "application/octet-stream";
            }
        });

        // Enable focus for D-Pad navigation
        webView.setFocusable(true);
        webView.setFocusableInTouchMode(true);
        webView.requestFocus();
    }

    @Override
    public void onDreamingStarted() {
        super.onDreamingStarted();
        // WebView content auto-starts, no additional action needed
    }

    @Override
    public void onDreamingStopped() {
        super.onDreamingStopped();
        if (webView != null) {
            webView.stopLoading();
        }
    }

    @Override
    public void onDetachedFromWindow() {
        if (webView != null) {
            webView.stopLoading();
            webView.destroy();
            webView = null;
        }
        super.onDetachedFromWindow();
    }

    @Override
    public boolean dispatchKeyEvent(KeyEvent event) {
        // Pass key events to WebView for D-Pad navigation
        if (webView != null && event.getAction() == KeyEvent.ACTION_DOWN) {
            switch (event.getKeyCode()) {
                case KeyEvent.KEYCODE_BACK:
                    // Back button exits the screensaver
                    finish();
                    return true;
                case KeyEvent.KEYCODE_DPAD_LEFT:
                case KeyEvent.KEYCODE_DPAD_RIGHT:
                case KeyEvent.KEYCODE_DPAD_UP:
                case KeyEvent.KEYCODE_DPAD_DOWN:
                case KeyEvent.KEYCODE_DPAD_CENTER:
                case KeyEvent.KEYCODE_ENTER:
                    // Let WebView handle D-Pad for slide navigation
                    return webView.dispatchKeyEvent(event);
            }
        }
        return super.dispatchKeyEvent(event);
    }
}
