import React, { useState } from "react";
import faqData from "../../utility/data.json";
import "./Faq.scss";
import type { FAQItem } from "../../utility/types";
import { IoIosArrowDown } from "react-icons/io";
import { MdKeyboardArrowRight } from "react-icons/md";

const FAQ: React.FC = () => {
  const [openId, setOpenId] = useState<string>("");

  const toggleFAQ = (id: string) => {
    setOpenId(openId === id ? "" : id);
  };

  return (
    <div className="faq-container">
      <h2 className="faq-heading">ESim FAQ</h2>

      <div className="faq-list">
        {faqData.map((faq: FAQItem) => (
          <div
            key={faq.id}
            className={` ${openId === faq.id ? "faq-open" : ""}`}
          >
            <button className="faq-question" onClick={() => toggleFAQ(faq.id)}>
              <span>{faq.title}</span>
              <span className="faq-icon">
                {openId === faq.id ? (
                  <IoIosArrowDown />
                ) : (
                  <MdKeyboardArrowRight />
                )}
              </span>
            </button>

            <div className="faq-answer">
              <p>{faq.content}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQ;
