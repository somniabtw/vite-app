import './AppLayout.css'
// import Clock from "../../components/Clock/Clock.jsx";
import Button from "../../../components/Button/Button.jsx";

function AppLayout()
{
    const handleClick = (message) => {
        alert(message);
    };

  return (
      <div className="container py-5">
      <h1 className="mb-4">Button Component Showcase</h1>

      {/* BASIC VARIANTS */}
      <section className="mb-4">
          <h3>1. Variants</h3>
          <div className="d-flex flex-wrap gap-2">
              <Button variant="primary">Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="success">Success</Button>
              <Button variant="danger">Danger</Button>
              <Button variant="warning">Warning</Button>
              <Button variant="info">Info</Button>
              <Button variant="light">Light</Button>
              <Button variant="dark">Dark</Button>
              <Button variant="link">Link</Button>
          </div>
      </section>

      {/* OUTLINE BUTTONS */}
      <section className="mb-4">
          <h3>2. Outline buttons</h3>
          <div className="d-flex flex-wrap gap-2">
              <Button outline="primary">Primary</Button>
              <Button outline="secondary">Secondary</Button>
              <Button outline="success">Success</Button>
              <Button outline="danger">Danger</Button>
              <Button outline="warning">Warning</Button>
              <Button outline="info">Info</Button>
              <Button outline="dark">Dark</Button>
          </div>
      </section>

      {/* SIZES */}
      <section className="mb-4">
          <h3>3. Sizes</h3>
          <div className="d-flex align-items-center flex-wrap gap-2">
              <Button variant="primary" smallOrLarge="sm">
                  Small
              </Button>

              <Button variant="primary">
                  Medium
              </Button>

              <Button variant="primary" smallOrLarge="lg">
                  Large
              </Button>
          </div>
      </section>

      {/* ROUNDED BUTTONS */}
      <section className="mb-4">
          <h3>4. Roundness</h3>
          <div className="d-flex flex-wrap gap-2">
              <Button variant="primary">Default</Button>
              <Button variant="primary" roundness="rounded">
                  Rounded
              </Button>
              <Button variant="primary" roundness="pill">
                  Pill
              </Button>
          </div>
      </section>

      {/* STATES */}
      <section className="mb-4">
          <h3>5. States</h3>
          <div className="d-flex flex-wrap gap-2">
              <Button variant="primary">Default</Button>
              <Button variant="primary" disabled>
                  Disabled
              </Button>
              <Button variant="primary" state="active">
                  Active
              </Button>
              <Button variant="primary" state="loading">
                  Loading
              </Button>
          </div>
          <p className="text-muted mt-2">
              Hover, focus and pressed states are demonstrated
              through normal mouse and keyboard interaction.
          </p>
      </section>

      {/* FULL WIDTH */}
      <section className="mb-4">
          <h3>6. Full width</h3>
          <Button variant="success" fullWidth>
              Full width button
          </Button>
      </section>

      {/* ICONS */}
      <section className="mb-4">
          <h3>7. Icons</h3>
          <div className="d-flex flex-wrap gap-2">
              <Button
                  variant="primary"
                  iconPosition="left"
                  iconClassName="bi bi-house"
              >
                  Home
              </Button>

              <Button
                  variant="success"
                  iconPosition="right"
                  iconClassName="bi bi-arrow-right"
              >
                  Continue
              </Button>

              <Button
                  variant="danger"
                  iconPosition="left"
                  iconClassName="bi bi-trash"
              >
                  Delete
              </Button>
          </div>
      </section>

      {/* CLICK EVENTS */}
      <section className="mb-4">
          <h3>8. Click events</h3>
          <div className="d-flex flex-wrap gap-2">
              <Button
                  variant="primary"
                  onClick={() => handleClick("Primary clicked!")}
              >
                  Click me
              </Button>

              <Button
                  variant="success"
                  onClick={() => handleClick("Saved successfully!")}
              >
                  Save
              </Button>
          </div>
      </section>

      {/* HTML BUTTON TYPES */}
      <section className="mb-4">
          <h3>9. Button types</h3>
          <form onSubmit={(e) => {
              e.preventDefault();
              alert("Form submitted!");
          }}>
              <div className="d-flex flex-wrap gap-2">
                  <Button variant="primary" type="button">
                      Button
                  </Button>

                  <Button variant="success" type="submit">
                      Submit
                  </Button>

                  <Button variant="danger" type="reset">
                      Reset
                  </Button>
              </div>
          </form>
      </section>

      {/* TOOLTIP */}
      <section className="mb-4">
          <h3>10. Title / Tooltip</h3>
          <Button
              variant="primary"
              title="This is a button tooltip"
          >
              Hover over me
          </Button>
      </section>

      {/* CUSTOM CSS */}
      <section className="mb-4">
          <h3>11. Custom className</h3>
          <Button
              variant="primary"
              className="custom-shadow"
          >
              Custom styling
          </Button>
      </section>
  </div>
);
}

export default AppLayout;
