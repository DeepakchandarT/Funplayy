// app/layout.jsx

export const metadata = {
  title: "3D Typewriter Scene",
  description: "A Spline 3D + Typewriter animation page",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          padding: 0,
          overflow: "hidden",
          backgroundColor: "black",
        }}
      >
        {children}
      </body>
    </html>
  );
}

