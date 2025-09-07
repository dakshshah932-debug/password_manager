import React, { useRef, useState, useEffect } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import { v4 as uuidv4 } from 'uuid';

const Manager = () => {
  const ref = useRef();
  const passwordRef = useRef();
  const [form, setform] = useState({ site: "", username: "", password: "" });
  const [passwordArray, setPasswordArray] = useState([]);
  

  const getpasswords= async () => {
     let req= await fetch("http://localhost:3000/")
     const passwords = await req.json()
    if (passwords) setPasswordArray(passwords);
    console.log(passwords)
    
  }
  

  useEffect(() => {
    getpasswords()
   
    
  }, []);

  const handleChange = (e) => {
    setform({ ...form, [e.target.name]: e.target.value });
  };

  const showPassword = () => {
    if (passwordRef.current.type === "password") {
      passwordRef.current.type = "text";
      ref.current.src = "icons/eye.svg";
    } else {
      passwordRef.current.type = "password";
      ref.current.src = "icons/eyeclose.svg";
    }
  };

  const addPassword = async () => {
    if (form.site.length > 3 && form.username.length > 3 && form.password.length > 3) {

      // await fetch("http://localhost:3000",{method:"DELETE",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:form.id})})
                                
      setPasswordArray([...passwordArray,{ ...form, id: uuidv4() }]);
       await fetch("http://localhost:3000",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...form,id:uuidv4()})})


      toast.success('Password Saved Successfully!', { theme: "dark" });
      setform({ site: "", username: "", password: "" });
    }
    else {
      toast.error('Error:Password Not Saved!', {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
        // transition: Bounce,
      
      });;
    }
    
  };

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    toast.success('Copied to clipboard!', { theme: "light" });
  };

  const handleDelete = async (id) => {
    
      const updated = passwordArray.filter(item => item.id !== id);
      console.log("updated",updated)
      console.log(id)
      setPasswordArray(updated);
             await fetch("http://localhost:3000",{method:"DELETE",headers:{"Content-Type":"application/json"},body:JSON.stringify({id})})

      // localStorage.setItem("passwords", JSON.stringify(updated));
      
      toast.success('Password deleted successfully!', { theme: "light" });
    
  };

  const handleEdit = (id) => {
   
      setform( {...passwordArray.filter(item => item.id === id)[0],id:id});
      setPasswordArray(passwordArray.filter(item => item.id !== id));
    
  };

  return (
    <>
      <ToastContainer />
      <div class="absolute inset-0 -z-10 min-h-screen w-full bg-green-50 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]"><div class="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-green-400 opacity-20 blur-[100px]"></div></div>

      <div className="container mx-auto px-4 py-6 ">
        {/* Header */}
        <div className="text-center font-bold text-4xl md:text-3xl xs:text-2xl">
          <span className="text-green-500">&lt;</span>Pass
          <span className="text-green-500">OP/&gt;</span>
          <p className="text-green-900 text-lg">Your Own Password Manager</p>
        </div>

        {/* Input Form */}
        <div className="text-white flex flex-col p-4 items-center gap-4">
          <input
            placeholder="Enter Website URL"
            value={form.site}
            onChange={handleChange}
            className="rounded-full border border-green-500 w-full sm:w-2/3 lg:w-1/2 text-black px-4 py-2"
            type="text"
            name="site"
          />

          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-2/3 lg:w-1/2">
            <input
              placeholder="Enter Username"
              value={form.username}
              onChange={handleChange}
              className="rounded-full border border-green-500 flex-1 text-black px-4 py-2"
              type="text"
              name="username"
            />
            <div className="relative ">
              <input
                ref={passwordRef}
                placeholder="Enter Password"
                value={form.password}
                onChange={handleChange}
                className="rounded-full border border-green-500 w-full text-black px-4 py-2"
                type="password"
                name="password"
              />
              <span className="absolute right-3 top-2.5 cursor-pointer">
                <img ref={ref} src="icons/eyeclose.svg" alt="" onClick={showPassword} />
              </span>
            </div>
          </div>

          <button
            onClick={addPassword}
            className="text-black border-2 border-green-900 bg-green-400 rounded-full px-6 py-2 hover:bg-green-500 flex gap-2 items-center"
          >
            <lord-icon src="https://cdn.lordicon.com/gzqofmcx.json" trigger="hover"></lord-icon>
            Save
          </button>
        </div>

        {/* Password Table */}
        <div className="passwords mt-6 xl:px-[30vh] lg:px-[10vh] md:px-[5vh] sm:px-[2vh]    ">
          <h2 className="font-bold text-xl py-3">Your Passwords</h2>
          {passwordArray.length === 0 ? (
            <div>No passwords to show</div>
          ) : (
            <div className="overflow-x-auto rounded-md  scrollbar-thin scrollbar-thumb-green-600 scrollbar-track-transparent">

              <table className="table-auto w-full  overflow-scroll mb-10 rounded-md">
                <thead className="bg-green-800 text-white rounded-md ">
                  <tr>
                    <th className="py-2 px-4">Website</th>
                    <th className="py-2 px-4">Username</th>
                    <th className="py-2 px-4">Password</th>
                    <th className="py-2 px-4">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-green-100">
                  {passwordArray.map((item) => (
                    <tr key={item.id} className="text-center">
                      <td className="relative py-2 px-4">
                        <a href={item.site} target="_blank" rel="noreferrer">{item.site}</a>
                        <img
                          onClick={() => handleCopy(item.site)}
                          src="icons/copy.svg"
                          className="cursor-pointer w-5 h-5 absolute right-2 top-1/2 -translate-y-1/2"
                          alt="Copy"
                        />
                      </td>
                      <td className="relative py-2 px-4">
                        {item.username}
                        <img
                          onClick={() => handleCopy(item.username)}
                          src="icons/copy.svg"
                          className="cursor-pointer w-5 h-5 absolute right-2 top-1/2 -translate-y-1/2"
                          alt="Copy"
                        />
                      </td>
                      <td className="relative py-2 px-4">
                        {"*".repeat(item.password.length)}
                        <img
                          onClick={() => handleCopy(item.password)}
                          src="icons/copy.svg"
                          className="cursor-pointer w-5 h-5 absolute right-2 top-1/2 -translate-y-1/2"
                          alt="Copy"
                        />
                      </td>
                      <td className="flex justify-center gap-3 py-2">
                        <lord-icon
                          onClick={() => handleEdit(item.id)}
                          src="https://cdn.lordicon.com/exymduqj.json"
                          trigger="hover"
                          stroke="bold"
                        />
                        <lord-icon
                          onClick={() => handleDelete(item.id)}
                          src="https://cdn.lordicon.com/jzinekkv.json"
                          trigger="hover"
                          stroke="bold"
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Manager;
