import Footer from '@theme-original/DocItem/Footer';

// Adds a "something wrong?" note under every handbook page.
export default function FooterWrapper(props) {
  return (
    <>
      <p className="hb-report">
        Something on this page wrong or out of date? Email Phedra Arthur at{' '}
        <a href="mailto:phedra.arthur@focusconsulting.io">phedra.arthur@focusconsulting.io</a> with the page and what
        needs to change.
      </p>
      <Footer {...props} />
    </>
  );
}
