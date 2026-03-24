export default function Artboards() {
  return (
    <section className="panel-card">
      <div className="panel-card__content">
        <div className="panel-card__header">
          <div className="section-title">
            <div>
              <h2>Responsive artboards</h2>
              <small>Desktop and mobile layout previews included in-app for design review.</small>
            </div>
          </div>
        </div>

        <div className="artboard-grid">
          <div className="artboard">
            <div className="artboard__content">
              <div className="artboard-header">
                <strong>Desktop</strong>
                <span className="badge positive">1440 px</span>
              </div>
              <div className="artboard-body">
                <div className="artboard-block hero" />
                <div className="artboard-block tall" />
                <div className="artboard-block tall" />
                <div className="artboard-block" />
              </div>
            </div>
          </div>

          <div className="artboard artboard--mobile">
            <div className="artboard__content">
              <div className="artboard-header">
                <strong>Mobile</strong>
                <span className="badge neutral">390 px</span>
              </div>
              <div className="artboard-body">
                <div className="artboard-block hero" />
                <div className="artboard-block tall" />
                <div className="artboard-block tall" />
                <div className="artboard-footer">
                  <div className="artboard-block" style={{ flex: 1 }} />
                  <div className="artboard-block" style={{ flex: 1 }} />
                  <div className="artboard-block" style={{ flex: 1 }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
