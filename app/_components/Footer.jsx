export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-purple-700 via-purple-900 to-purple-700 bg-opacity-30 backdrop-blur-md border-t border-purple-400 py-6 ">
      <div className="container mx-auto text-center text-white select-none drop-shadow-md font-medium">
        <p>
          &copy; {new Date().getFullYear()} NextShop 🛍️. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
