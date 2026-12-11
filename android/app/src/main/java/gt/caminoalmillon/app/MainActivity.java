package gt.caminoalmillon.app;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.content.Intent;
import android.graphics.Color;
import android.net.Uri;
import android.os.Bundle;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

/**
 * Abre el juego publicado en GitHub Pages. El juego vive en la web, así que
 * cada cambio publicado llega solo al celular, sin reinstalar la app.
 */
public class MainActivity extends Activity {

    private WebView web;
    private Uri gameUri;

    @SuppressLint("SetJavaScriptEnabled")
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        gameUri = Uri.parse(BuildConfig.GAME_URL);

        web = new WebView(this);
        web.setBackgroundColor(Color.parseColor("#0F5D45"));
        setContentView(web);

        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);          // localStorage: partidas guardadas
        s.setDatabaseEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setCacheMode(WebSettings.LOAD_DEFAULT);
        s.setLoadWithOverviewMode(true);
        s.setUseWideViewPort(true);
        s.setSupportZoom(false);
        s.setUserAgentString(s.getUserAgentString() + " CaminoAlMillonApp");

        web.setWebChromeClient(new WebChromeClient());
        web.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest req) {
                Uri u = req.getUrl();
                String scheme = u.getScheme();
                boolean sameSite = ("https".equals(scheme) || "http".equals(scheme))
                        && gameUri.getHost() != null && gameUri.getHost().equalsIgnoreCase(u.getHost());
                if (sameSite) return false;
                // WhatsApp, correo, otras páginas: se abren fuera de la app
                try {
                    startActivity(new Intent(Intent.ACTION_VIEW, u));
                } catch (Exception ignored) { }
                return true;
            }

            @Override
            public void onReceivedError(WebView view, WebResourceRequest req, WebResourceError err) {
                if (req.isForMainFrame()) showOffline();
            }
        });

        if (savedInstanceState != null) {
            web.restoreState(savedInstanceState);
        } else {
            web.loadUrl(BuildConfig.GAME_URL);
        }
    }

    /** Solo se ve la primera vez sin internet (después el juego queda guardado en el celular). */
    private void showOffline() {
        String html = "<html><head><meta name='viewport' content='width=device-width,initial-scale=1'>"
                + "<style>body{margin:0;height:100vh;display:flex;flex-direction:column;align-items:center;"
                + "justify-content:center;background:#0f5d45;color:#fff;font-family:sans-serif;text-align:center;padding:24px;box-sizing:border-box}"
                + "button{margin-top:20px;padding:14px 28px;font-size:18px;border:0;border-radius:12px;background:#f5c542;color:#0f5d45;font-weight:bold}</style></head>"
                + "<body><h2>Sin conexión</h2><p>Conéctate a internet la primera vez para descargar el juego.</p>"
                + "<button onclick=\"location.href='" + BuildConfig.GAME_URL + "'\">Reintentar</button></body></html>";
        web.loadDataWithBaseURL(BuildConfig.GAME_URL, html, "text/html", "UTF-8", BuildConfig.GAME_URL);
    }

    @Override
    public void onBackPressed() {
        if (web != null && web.canGoBack()) {
            web.goBack();
        } else {
            super.onBackPressed();
        }
    }

    @Override
    protected void onSaveInstanceState(Bundle outState) {
        super.onSaveInstanceState(outState);
        web.saveState(outState);
    }

    @Override
    protected void onPause() {
        web.onPause();
        super.onPause();
    }

    @Override
    protected void onResume() {
        super.onResume();
        web.onResume();
    }

    @Override
    protected void onDestroy() {
        if (web != null) {
            web.destroy();
            web = null;
        }
        super.onDestroy();
    }
}
