import React, { use, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import { addToPastes, updateToPastes } from "../redux/pasteslice";
import toast, { Toaster } from 'react-hot-toast';


const Home = () => {
  const [title, setTitle] = useState("");
  const [value, setValue] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();
  const pasteId = searchParams.get("pasteId");
  const dispatch = useDispatch();
  const allPaste = useSelector((state) => state.paste.pastes);



 useEffect(() => {
      if (pasteId) {
        const paste = allPaste.find((p)=> p._id === pasteId);  
        console.log("page Found")
        setTitle(paste.title);
        setValue(paste.content)
    }

    }, [pasteId])


  function createPaste() {

    const paste ={

        title:title,
        content: value,
        _id: pasteId || Date.now().toString(24),
        createdAt: new Date().toISOString(),
    }
    

    if(pasteId) {
        //update
        dispatch(updateToPastes(paste));

    }

    else{
        //create
        dispatch(addToPastes(paste));
    }


    // after creation or updation 

    setTitle("");
    setValue("");
    setSearchParams({});


  }


  return (
    <div>

      <div className=' rounded text-cyan-700  ' >

        <input className=" p-5 h-3 m-3 bg-green-100"
          type="text"
          placeholder="enter title here"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        
        <button onClick={createPaste}> 

            {pasteId ? "update my paste" : " Create My paste"}
            
        </button>

        {/* <textarea className="display-block row-20"> */}

        {/* </textarea> */}

        <div className="text-white border-1 mt-4 rounded-2xl p-2">
            <textarea
                value={value}
                placeholder="enter content here"
                onChange={(e)=> setValue(e.target.value)}
                rows={15}
                cols={51}
            
            />
        </div>

      </div>  

    </div>
  );
};

export default Home;
