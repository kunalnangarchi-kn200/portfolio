export const metadata = {
  title: "Kunal Nagarchi | Portfolio",
  description: "Digital Marketing & Operations Professional",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: "Arial, sans-serif" }}>
        {children}
      </body>
    </html>
  );
}
