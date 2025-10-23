import React from 'react';

const NewsLetter = () => {
    return (
      <div>
        <div class="w-11/12 mx-auto py-10  shadow-2xl ">
          <div class="">
            <div class="z-10">
              <img
               className='h-[300px] object-cover w-full'
                src="https://i.pinimg.com/1200x/f8/05/a7/f805a713c3df0180bf2811a6db5edbdc.jpg"
                alt=""
              />

              <p class="text-gray-700 mt-5 font-bold text-center">
                A whole new world for gamers! Play, compete, and level up your
                skills like never before. From shooters to racing and strategy,
                GameVerse has it all. Join now and dive into your next epic
                gaming adventure! 🚀
              </p>

              <form className="w-full">
              
                <div className="indicator flex justify-center">
                  <div className="indicator-item indicator-bottom">
                    <button className="btn btn-primary">
                      Subscribe Now to get update
                    </button>
                  </div>
                  <div className="card border-base-300 border shadow-sm">
                    <div className="card-body">
                      <h2 className="card-title">GameVerse</h2>
                      <p>Rerum reiciendis beatae tenetur excepturi</p>
                    </div>
                  </div>
                </div>

              </form>
            </div>

           
          </div>
        </div>
      </div>
    );
};

export default NewsLetter;