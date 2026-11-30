import Footer from '@theme-original/DocItem/Footer';

// Adds a "something wrong?" note under every handbook page.
export default function FooterWrapper(props) {
  return (
    <>
      <p className="hb-report">
        Something on this page wrong or out of date? Email People Ops at{' '}
        <a href="mailto:people@focusconsulting.io">people@focusconsulting.io</a> with the page and what
        needs to change.
      </p>
      <Footer {...props} />
    </>
  );
}
