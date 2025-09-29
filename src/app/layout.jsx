import "./globals.css";
import MainHeader from "../components/main-header/main-header";

export const metadata = {
  title: "The Foodies",
  description:
    "A fun, social app for food lovers to share, discover, and save delicious recipes.",
};

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <MainHeader />
        {children}
      </body>
    </html>
  );
}
