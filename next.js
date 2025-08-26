import NextAuth from "next-auth";
import { useSession } from "next-auth/clients";
const log = async () => {
  try {
    const res = await fetch("", {
      method: "POST",
      body: {
        firstName: "honey",
        lastName: "",
      },
      headers: { "Content-Type": "application/json" },
    });
    return res.json();
  } catch (e) {
    console.log(err);
  }
};

// export default function RootLayout({ chidren: { chidren: React.ReactNode } }) {
//     return <html>
//         <body>
//             {chidren}
//         </body>
//     </html>
// }
