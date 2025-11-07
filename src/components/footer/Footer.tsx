import GitHub from "@mui/icons-material/GitHub";
import LinkedIn from "@mui/icons-material/LinkedIn";

const Footer = () => {
  return (
    <div className="bg-white py-6 border-t border-gray-200 px-10">
      <div className="max-w-7xl flex items-center gap-4 m-auto justify-between flex-col md:flex-row">
        <span>© 2025 Karen Hirayama</span>
        <div className="flex gap-2">
          <a
            href="https://github.com/karenhirayama"
            aria-label="GitHub Profile Karen Hirayama"
            target="_blank"
          >
            <GitHub className="cursor-pointer text-gray-500 hover:text-gray-700" />
          </a>
          <a
            href="https://www.linkedin.com/in/karenhirayama/"
            aria-label="LinkedIn Profile Karen Hirayama"
            target="_blank"
          >
            <LinkedIn className="cursor-pointer text-gray-500 hover:text-gray-700" />
          </a>
        </div>
      </div>
    </div>
  );
};

export default Footer;
