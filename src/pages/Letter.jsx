import { useState, useEffect } from "react";
import Card from "../components/Card";

export default function Letter({ next }) {
  const [opened, setOpened] = useState(false);
  const [text, setText] = useState("");

  const fullText = `    Smridhi, I love you sooooo fuckinn muchh

Yes, You are mine and you belong to me, tu is janm mein bhi meri h
aur agle sabhi janm mein bhi meri hi hogi, tujhe koi andaza nhi h how much i love you.

Ma'am uth te hi sabse pehle dimag mein aap hi aati ho,Sach mein me tujhse bohot jyada hi pyaar krta hoon
aur krta rahunga hamesha hamesha, mera pyar tere liye kabhi kam nhi hoga, I want to be with you.

Mera pyar tere liye sirf bhadte jaa rha h and abhi aur bhadta rahega aur kabhi kam nhi hoga.

Tujhe mein kahin jaane dunga nhi, reh mere saath , jhel mere ko, rahunga sirf tera hi, jhelna tujhe hi padega, jaisa bhi hoon tera hi hoon.

Mein tere ko itna pyar krna chahta hoon ki tu bas pyaar se hi pagal ho jaaye 😂.

Yes, I know , i am not the perfect but i will try to become a perfect one for you, mein try krta rahunga jb tk perfect bn nhi jata.

kalesh bhi karunga , but its okay to have kalesh and argument rather than ki chup rehna, khaunga tera dimag hamesha, karunga tujhe pareshan, tu meri h, tere pe itna to haq bnta hi h.

Smridhiii, I love you infinity and will love you forever

I want you in every chapter of my life.


forever Yours❤️ Kartikay `;

  // ✍️ realistic handwriting typing
  useEffect(() => {
    if (!opened) return;

    let i = 0;
    function type() {
      if (i < fullText.length) {
        setText(prev => prev + fullText[i]);
        i++;
        setTimeout(type, Math.random() * 90 + 70);
      }
    }
    type();
  }, [opened]);

  return (
    <Card>
      {!opened ? (
        <>
          <h2 className="text-pink-400 text-sm">A Special Letter 💌</h2>
          <h1 className="text-3xl font-bold text-pink-600">
            Tap the letter
          </h1>

          <img
            src="/envelope.png"
            onClick={() => setOpened(true)}
            className="w-52 mt-10 cursor-pointer drop-shadow-2xl"
          />
        </>
      ) : (
        <>
          {/* 📜 BIG SCROLLABLE LETTER */}
          <div className="relative w-full h-[520px] mt-4 flex justify-center">

            {/* PAPER */}
            <img
              src="/letter-paper.png"
              className="absolute w-[360px] h-[520px] object-cover rounded-xl shadow-2xl"
            />

            {/* TEXT AREA */}
            <div
              className="absolute top-[70px] w-[290px] h-[380px] overflow-y-scroll whitespace-pre-wrap no-scrollbar
"
              style={{
                fontFamily: "Handlee",
fontSize: "20px",
lineHeight: "32px",
color: "#5a1e1e"

              }}
            >
              {text}
              <span className="animate-pulse">|</span>
            </div>

          </div>

          <button
            onClick={next}
            className="mt-4 bg-purple-500 text-white px-6 py-2 rounded-full"
          >
            Continue 💖
          </button>
        </>
      )}
    </Card>
  );
}
