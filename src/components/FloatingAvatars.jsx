import React from 'react';

const FloatingAvatars = () => {
  const avatars = [
    { src: "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix", pos: "top-[10%] left-[10%]" },
    { src: "https://api.dicebear.com/7.x/avataaars/svg?seed=Aneka", pos: "top-[40%] right-[5%]" },
    { src: "https://api.dicebear.com/7.x/avataaars/svg?seed=Liam", pos: "bottom-[15%] left-[20%]" },
    { src: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sara", pos: "bottom-[30%] right-[15%]" },
  ];

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden hidden lg:block">
      {avatars.map((avatar, i) => (
        <div
          key={i}
          className={`absolute ${avatar.pos} transition-all duration-1000 animate-pulse`}
          style={{ animationDelay: `${i * 0.5}s` }}
        >
          <div className="p-1 rounded-2xl bg-[color:--color-surface] border border-[color:--color-border-main] shadow-2xl">
            <img
              src={avatar.src}
              alt="User"
              className="w-12 h-12 md:w-16 md:h-16 rounded-xl object-cover"
            />
          </div>
        </div>
      ))}
    </div>
  );
};

export default FloatingAvatars;
