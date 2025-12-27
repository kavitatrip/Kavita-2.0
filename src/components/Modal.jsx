import React, { useEffect, useState } from "react";
import "../modal.css";

export const Modal = () => {
  const [openModal, setOpenModal] = useState(false);

  useEffect(() => {
    window.addEventListener("mousedown", () => setOpenModal(false));

    return () =>
      window.addEventListener("mouseleave", () => setOpenModal(false));
  }, [openModal]);

  const handleOpenModal = () => {
    setOpenModal(true);
  };

  const handleCloseModal = () => {
    setOpenModal(false);
  };

  return (
    <div>
      <button onClick={handleOpenModal}>Open</button>
      {openModal && (
        <div className="modal-overlay">
          <div className="modal">
            <p>Select to proceed further</p>
             <div>
              <button className="modal-buttons" onClick={handleCloseModal}>
                Yes
              </button>
              <button className="modal-buttons" onClick={handleCloseModal}>
                No
              </button>
            </div>
          </div>
         
        </div>
      )}
    </div>
  );
};
