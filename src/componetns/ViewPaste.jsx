import React, { use } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams, useSearchParams } from "react-router-dom";
import { addToPastes, updateToPastes } from "../redux/pasteslice";
import toast, { Toaster } from "react-hot-toast";
import Paste from "./Paste";

const ViewPaste = () => {
  const { id } = useParams();
  const allPastes = useSelector((state) => state.paste.pastes);

  const paste = allPastes.filter((p) => p._id===id)[0];
  console.log("Final Paste: ", paste);

  return (
    <div>
      <div className=" rounded text-cyan-700  ">
        <input
          className=" p-5 h-3 m-3 bg-green-100"
          type="text"
          placeholder="enter title here"
        //   value={paste.title}
        value={paste.title}
          disabled
          onChange={(e) => setTitle(e.target.value)}
        />

        {/* <button onClick={createPaste}> 

            {pasteId ? "update my paste" : " Create My paste"}
            
        </button> */}

        {/* <textarea className="display-block row-20"> */}

        {/* </textarea> */}

        <div className="text-white border-1 mt-4 rounded-2xl p-2">
          <textarea
            disabled
            // value={paste.content}
            value={paste.content}
            placeholder="enter content here"
            onChange={(e) => setValue(e.target.value)}
            rows={15}
            cols={51}
          />
        </div>
      </div>
    </div>
  );
};

export default ViewPaste;
