"use client";

import { createClient } from "@/lib/supabase/client";
import { useState } from "react";



export default function Home() {

  const [firstname, setFirstname] = useState('');
  const [lastname, setLastname] = useState('');
  const [email, setEmail] = useState('');
  const [desc, setDesc] = useState('');

  async function sendcase(e: React.SubmitEvent) {
    e.preventDefault();

    const supabase = createClient();

    const { error } = await supabase
    .from('Cases')
    .insert({ first_name: firstname,
              last_name: lastname,
              email: email,
              desc: desc,
              status_text: "Pending"
     });

    if (error) {
      console.log(error);
    }
  }

  return (
    <div className="flex flex-row font-sans h-screen w-full">
      <div className="w-1/2 h-full">
      <div className="flex h-full items-center justify-center">
        <form className="form" onSubmit={sendcase}>
            <p className="title">Briefly </p>
            <p className="message">Signup now and get full access to our app. </p>
                <div className="flex">
                <label>
                    <input required placeholder="" type="text" className="input" onChange={(e) => {setFirstname(e.target.value)}}/>
                    <span>Firstname</span>
                </label>

                <label>
                    <input required placeholder="" type="text" className="input" onChange={(e) => {setLastname(e.target.value)}}/>
                    <span>Lastname</span>
                </label>
            </div>  
                    
            <label>
                <input required placeholder="" type="email" className="input" onChange={(e) => {setEmail(e.target.value)}}/>
                <span>Email</span>
            </label> 
                
            <label>
                <textarea required placeholder="" className="input" onChange={(e) => {setDesc(e.target.value)}}/>
                <span>Description</span>
            </label>
            <button className="submit">Submit</button>
        </form>
      </div>
      </div>
      <div className="w-1/2 h-full overflow-hidden rounded-bl-[12rem]">
        <div className="w-full h-full bg-[url(/images/briefly_bg.jpg)] bg-cover bg-center infinite-zoom rounded-bl-[12rem]">
          
        </div>
      </div>
    </div>
  );
}
