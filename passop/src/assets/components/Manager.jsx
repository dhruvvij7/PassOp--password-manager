import React from "react";
import { useRef, useState, useEffect } from "react";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Bounce } from 'react-toastify';
import { v4 as uuidv4 } from 'uuid';

const Manager = () => {
  const ref = useRef();
  const passwordRef = useRef();
  const [form, setform] = useState({ site: "", username: "", password: "" });
  const [passwordarray, setpasswordarray] = useState([]);

  const getpassword = async () => {
    let req = await  fetch("https://passop-password-manager-bv5s.onrender.com/");
    let passwords = await req.json()
    setpasswordarray(passwords);
    console.log(passwords);
    
  }
  
  useEffect(() => {
    getpassword();  
  }, []);

  const showpass = () => {
    if (ref.current.src.includes("eye.png")) {
      ref.current.src = "/eye-crossed.svg"; // switch to eyecross
      passwordRef.current.type = "text"
    } else {
      passwordRef.current.type = "password"
      ref.current.src = "/eye.png"; // switch back
    }
  };
  const savepass = async () => {
    toast("Password saved successfully!", {
      position: "top-right",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "dark",
      transition: Bounce,
    });
    setpasswordarray([...passwordarray, {...form, id:uuidv4()}]);
    let res = await fetch("https://passop-password-manager-bv5s.onrender.com/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({...form, id: uuidv4()})
    });
    // localStorage.setItem("passwords", JSON.stringify([...passwordarray, {...form, id:uuidv4()}]));
    setform({ site: "", username: "", password: "" }) // ✅ clears the inputs
    console.log([...passwordarray, {...form, id:uuidv4()}]);
  }
  const deletepass =  async (id) => {
    toast("Password deleted successfully!", {
      position: "top-right",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "dark",
      transition: Bounce,
    });
    console.log("deleting", id);
    setpasswordarray(passwordarray.filter(item => item.id!==id));
     let res = await fetch("https://passop-password-manager-bv5s.onrender.com/", {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({id})
    });
    // localStorage.setItem("passwords", JSON.stringify(passwordarray.filter(item => item.id!==id)));
  };
  const editpass = (id) => {
    console.log("editing", id);
    setform(passwordarray.filter(item=>item.id===id)[0]);
    setpasswordarray(passwordarray.filter(item => item.id!==id));

  }
  const handlechange = (e) => {
    setform({ ...form, [e.target.name]: e.target.value });
  };
  const copytext = (text) => {
    toast("Copied to clipboard: " + text, {
      position: "top-right",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "dark",
      transition: Bounce,
    });
    navigator.clipboard.writeText(text)
  }



  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
        transition={Bounce}
      />
      <div className="absolute top-0 z-[-2] h-screen w-screen bg-[#000000] bg-[radial-gradient(#ffffff33_1px,#00091d_1px)] bg-[size:20px_20px]"></div>

      <div className=" mycontainer ">
        <h1 className="text-2xl sm:text-4xl text-center font-bold text-white">
          <span className="text-green-500"> &lt;</span>
          Pass
          <span className="text-green-500">OP/&gt;</span>
        </h1>
        <p className="text-center text-white font-bold">
          Your Own Password Manager
        </p>
        <div className="text-black flex flex-col gap-3 items-center">
          <input
            value={form.site}
            onChange={handlechange}
            placeholder="enter website URL"
            className="rounded-full border border-green-500 w-full p-4 py-1"
            type="text"
            name="site"
            id=""
          />
          <div className=" flex flex-col sm:flex-row w-full gap-2 ">
            <input
              value={form.username}
              onChange={handlechange}
              placeholder="enter username"
              className="rounded-full border border-green-500 w-full p-4 py-1"
              type="text"
              name="username"
              id=""
            />
            <div className="relative">
              <input
                ref={passwordRef}
                value={form.password}
                onChange={handlechange}
                placeholder="enter password"
                className="rounded-full border border-green-500 w-full p-4 py-1"
                type="password"
                name="password"
                id=""
              />
              <span
                className="absolute  top-2  right-2 cursor-pointer"
                onClick={showpass}
              >
                <img ref={ref} src="/eye.png" alt="eye" width={32} />
              </span>
            </div>
          </div>
          <button
            onClick={savepass}
            className="justify-center items-center flex bg-green-200  rounded-full w-fit p-5 py-1 gap-3 font-bold border-2 border-green-800"
          >
            <lord-icon
              src="https://cdn.lordicon.com/vjgknpfx.json"
              trigger="hover"
            ></lord-icon>
            Add Password
          </button>
        </div>
      </div>
      <div className="passwords w-full sm:w-3/4 m-auto">
        <h2 className="text-white font-bold text-xl">Stored Passwords</h2>
        {passwordarray.length === 0 && <div className="text-white">No passwords stored.</div>}
        {passwordarray.length > 0 &&

          <div className="overflow-x-auto">
          <table className="table-auto text-white w-full m-auto min-w-[600px]">
            <thead className="bg-green-700">
              <tr>
                <th>Website</th>
                <th>Username</th>
                <th>Password</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody className="bg-green-50 text-black">
              {passwordarray.map((item, index) => {
                return (
                  <tr key={index}>
                    <td className="border border-white text-center w-32 py-2 px-4">
                      <div className="flex items-center justify-center gap-2">
                        <a href={item.site} target="_blank" rel="noopener noreferrer">{item.site}</a>
                        <img className="w-5 cursor-pointer" src="/copy.png" alt="copy" onClick={() => copytext(item.site)} />
                      </div>
                    </td>
                    <td className="border border-white text-center py-2 px-4">
                      <div className="flex items-center justify-center gap-2">
                        {item.username}
                        <img className="w-5 cursor-pointer" src="/copy.png" alt="copy" onClick={() => copytext(item.username)} />
                      </div>
                    </td>
                    <td className="border border-white text-center py-2 px-4">
                      <div className="flex items-center justify-center gap-2">
                        {item.password}
                        <img className="w-5 cursor-pointer" src="/copy.png" alt="copy" onClick={() => copytext(item.password)} />
                      </div>
                    </td>
                    <td className="border border-white text-center py-2 px-4">
                      <span onClick={()=> {editpass(item.id)}} className="cursor-pointer" ><lord-icon
                        src="https://cdn.lordicon.com/fikcyfpp.json"
                        trigger="hover"
                        stroke="bold">
                      </lord-icon></span>
                      <span onClick={()=> {deletepass(item.id)}} className="cursor-pointer">
                        <lord-icon
                          src="https://cdn.lordicon.com/jzinekkv.json"
                          trigger="hover"
                          stroke="bold">
                        </lord-icon>
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          </div>
        }
      </div>
    </>
  );
};

export default Manager;

