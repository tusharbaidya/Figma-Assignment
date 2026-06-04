const footerColumns = [
  {
    title: "Company",
    links: ["Home", "Studio", "Service", "Blog"],
  },
  {
    title: "Terms & Policies",
    links: ["Privacy Policy", "Terms & Conditions", "Explore", "Accessibility"],
  },
  {
    title: "Follow Us",
    links: ["Instagram", "LinkedIn", "Youtube", "Twitter"],
  },
];

function Footer() {
  return (
    <footer className="bg-[#d8ede6] border-t border-black/10 px-6 md:px-16 pb-12 pt-8">
      <hr className="border-black/20 mb-10" />
      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-10 mb-12">
        {footerColumns.map((col) => (
          <div key={col.title}>
            <h4 className="font-semibold text-black text-sm mb-5">{col.title}</h4>
            <ul className="space-y-3">
              {col.links.map((l) => (
                <li key={l}>
                  <a href="#" className="text-sm text-gray-600 hover:text-black transition-colors">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}

        {/* Contact column */}
        <div>
          <h4 className="font-semibold text-black text-sm mb-5">Terms &amp; Policies</h4>
          <address className="not-italic text-sm text-gray-600 space-y-3 leading-snug">
            <p>1498w Fluton ste, STE<br />2D Chicago, IL 63867.</p>
            <p>(123) 456789000</p>
            <p>info@elementum.com</p>
          </address>
        </div>
      </div>

      <p className="text-center text-sm text-gray-500">©2023 Elementum. All rights reserved</p>
    </footer>
  );
}

export default Footer;
