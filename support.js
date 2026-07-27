<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="" />
<link href="https://fonts.googleapis.com/css2?family=Source+Sans+3:ital,wght@0,300;0,400;0,600;0,700&display=swap" rel="stylesheet" />
<style>
  body { margin: 0; background: #eef1f6; font-family: "Source Sans 3", "Helvetica Neue", Helvetica, Arial, sans-serif; -webkit-font-smoothing: antialiased; }
  a { color: #1155cc; text-decoration: none; }
  a:hover { color: #0b3d91; text-decoration: underline; }
  input { font-family: inherit; }
  input::placeholder, textarea::placeholder { color: #7c8798; }
  textarea { font-family: inherit; }
</style>
</helmet>
<div style="width: 1536px; min-height: 1080px; margin: 0 auto; background: #fff; color: #1b2432; display: grid; grid-template-rows: 105px 1fr; box-shadow: 0 0 0 1px #dfe4ec;">

  <header style="display: flex; align-items: center; justify-content: space-between; padding: 0 34px 0 26px; border-bottom: 1px solid #e3e8f0; background: #fff;">
    <div style="display: flex; align-items: center; gap: 16px;">
      <div style="width: 58px; height: 58px; border: 1px dashed #b9c4d6; border-radius: 6px; display: grid; place-items: center; background: repeating-linear-gradient(135deg, #f4f7fc 0 6px, #eaeff8 6px 12px); font: 400 8px/1.15 ui-monospace, monospace; color: #7c8798; text-align: center; letter-spacing: 0.02em;">client<br />logo</div>
      <div style="display: flex; flex-direction: column; gap: 1px;">
        <div style="font-size: 15px; font-weight: 700; letter-spacing: 0.055em; color: #1a4fa0;">KAISER PERMANENTE<span style="font-size: 9px; vertical-align: super;">&reg;</span></div>
        <div style="font-size: 30px; font-weight: 700; letter-spacing: -0.015em; line-height: 1.08; color: #12459b;">Kaiser Safe AI</div>
        <div style="font-size: 16px; color: #46536a;">Powered by <span style="color: #1a63d6; font-weight: 700;">PLCY</span></div>
      </div>
    </div>
    <div style="display: flex; align-items: center; gap: 34px;">
      <div style="display: flex; align-items: center; gap: 9px; color: #2b3546; font-size: 16px; cursor: pointer;" style-hover="color: #12459b;">
        <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#3b475c" stroke-width="1.7"><circle cx="12" cy="12" r="9.2" /><path d="M9.7 9.3a2.4 2.4 0 1 1 3.4 2.2c-.7.4-1.1.9-1.1 1.7v.4" stroke-linecap="round" /><circle cx="12" cy="17.1" r="0.9" fill="#3b475c" stroke="none" /></svg>
        <span>Help</span>
      </div>
      <div style="display: flex; align-items: center; gap: 9px; color: #2b3546; font-size: 16px; cursor: pointer;" style-hover="color: #12459b;">
        <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#3b475c" stroke-width="1.7"><path d="M6.4 10.3a5.6 5.6 0 0 1 11.2 0c0 4 1.4 5.5 1.4 5.5H5s1.4-1.5 1.4-5.5Z" stroke-linejoin="round" /><path d="M10.2 18.6a2 2 0 0 0 3.6 0" stroke-linecap="round" /></svg>
        <span>Notifications</span>
      </div>
      <div style="display: flex; align-items: center; gap: 13px; cursor: pointer;">
        <div style="width: 44px; height: 44px; border-radius: 50%; background: #12459b; color: #fff; display: grid; place-items: center; font-size: 15px; font-weight: 700; letter-spacing: 0.02em;">JS</div>
        <div style="display: flex; flex-direction: column; line-height: 1.3;">
          <span style="font-size: 16px; font-weight: 600; color: #1b2432;">Jane Smith, RN</span>
          <span style="font-size: 13px; color: #6c7789;">Northridge Medical Center</span>
        </div>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6c7789" stroke-width="1.8"><path d="m6 9.5 6 6 6-6" stroke-linecap="round" stroke-linejoin="round" /></svg>
      </div>
    </div>
  </header>

  <div style="display: grid; grid-template-columns: 358px 1fr; min-height: 0;">

    <aside style="border-right: 1px solid #e3e8f0; background: #fbfcfe; padding: 30px 32px 26px; display: flex; flex-direction: column; gap: 0;">
      <button style="width: 100%; height: 54px; border: 0; border-radius: 9px; background: #103d8f; color: #fff; font-family: inherit; font-size: 19px; font-weight: 600; display: flex; align-items: center; justify-content: center; gap: 10px; cursor: pointer;" style-hover="background: #0c3178;">
        <span style="font-size: 21px; font-weight: 400; line-height: 1;">+</span> New chat
      </button>

      <div style="margin-top: 18px; height: 46px; border: 1px solid #d7dee9; border-radius: 9px; background: #fff; display: flex; align-items: center; gap: 11px; padding: 0 14px;">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#8b95a6" stroke-width="1.9"><circle cx="10.8" cy="10.8" r="6.4" /><path d="m15.6 15.6 3.6 3.6" stroke-linecap="round" /></svg>
        <input type="text" placeholder="Search chats" style="border: 0; outline: none; font-size: 16px; color: #1b2432; background: transparent; width: 100%;" />
      </div>

      <div style="margin-top: 26px; display: flex; flex-direction: column; gap: 4px;">
        <div style="display: flex; align-items: center; gap: 13px; padding: 8px 4px; border-radius: 7px; cursor: pointer;" style-hover="background: #eff3fa;">
          <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#3b475c" stroke-width="1.7"><path d="M3.6 7.4c0-.9.7-1.6 1.6-1.6h3.3l1.8 2.2h8.5c.9 0 1.6.7 1.6 1.6v7.4c0 .9-.7 1.6-1.6 1.6H5.2c-.9 0-1.6-.7-1.6-1.6V7.4Z" stroke-linejoin="round" /></svg>
          <span style="font-size: 17px; font-weight: 600; color: #1b2432;">My folders</span>
          <span style="margin-left: auto; font-size: 22px; color: #46536a; line-height: 1;">+</span>
        </div>
        <div style="display: flex; align-items: center; gap: 13px; padding: 8px 4px; border-radius: 7px; cursor: pointer;" style-hover="background: #eff3fa;">
          <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#3b475c" stroke-width="1.7"><path d="m12 4.4 2.4 4.9 5.4.8-3.9 3.8.9 5.4-4.8-2.6-4.8 2.6.9-5.4L4.2 10l5.4-.8L12 4.4Z" stroke-linejoin="round" /></svg>
          <span style="font-size: 17px; font-weight: 600; color: #1b2432;">Favorites</span>
        </div>
      </div>

      <div style="margin-top: 24px; font-size: 15px; font-weight: 600; color: #6c7789; letter-spacing: 0.01em;">Today</div>
      <div style="margin-top: 10px; border-top: 1px solid #e3e8f0; padding-top: 8px; display: flex; flex-direction: column; gap: 2px;">
        <div style="display: flex; align-items: center; gap: 13px; padding: 9px 4px; border-radius: 7px; cursor: pointer;" style-hover="background: #eff3fa;">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#5a677d" stroke-width="1.7" style="flex: none;"><path d="M4.4 11.2c0-3.3 3.4-6 7.6-6s7.6 2.7 7.6 6-3.4 6-7.6 6c-.9 0-1.7-.1-2.5-.3l-3.7 2 .8-3.1a6.6 6.6 0 0 1-2.2-4.6Z" stroke-linejoin="round" /></svg>
          <span style="font-size: 16px; color: #22303f;">Discharge instructions</span>
          <span style="margin-left: auto; font-size: 14px; color: #7c8798;">10:42 AM</span>
        </div>
        <div style="display: flex; align-items: center; gap: 13px; padding: 9px 4px; border-radius: 7px; cursor: pointer;" style-hover="background: #eff3fa;">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#5a677d" stroke-width="1.7" style="flex: none;"><path d="M4.4 11.2c0-3.3 3.4-6 7.6-6s7.6 2.7 7.6 6-3.4 6-7.6 6c-.9 0-1.7-.1-2.5-.3l-3.7 2 .8-3.1a6.6 6.6 0 0 1-2.2-4.6Z" stroke-linejoin="round" /></svg>
          <span style="font-size: 16px; color: #22303f;">Policy on patient privacy</span>
          <span style="margin-left: auto; font-size: 14px; color: #7c8798;">9:15 AM</span>
        </div>
        <div style="display: flex; align-items: center; gap: 13px; padding: 9px 4px; border-radius: 7px; cursor: pointer;" style-hover="background: #eff3fa;">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#5a677d" stroke-width="1.7" style="flex: none;"><path d="M4.4 11.2c0-3.3 3.4-6 7.6-6s7.6 2.7 7.6 6-3.4 6-7.6 6c-.9 0-1.7-.1-2.5-.3l-3.7 2 .8-3.1a6.6 6.6 0 0 1-2.2-4.6Z" stroke-linejoin="round" /></svg>
          <span style="font-size: 16px; color: #22303f;">Summarize lab report</span>
          <span style="margin-left: auto; font-size: 14px; color: #7c8798;">8:03 AM</span>
        </div>
      </div>

      <div style="margin-top: 22px; font-size: 15px; font-weight: 600; color: #6c7789;">Yesterday</div>
      <div style="margin-top: 10px; border-top: 1px solid #e3e8f0; padding-top: 8px; display: flex; flex-direction: column; gap: 2px;">
        <div style="display: flex; align-items: center; gap: 13px; padding: 9px 4px; border-radius: 7px; cursor: pointer;" style-hover="background: #eff3fa;">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#5a677d" stroke-width="1.7" style="flex: none;"><path d="M4.4 11.2c0-3.3 3.4-6 7.6-6s7.6 2.7 7.6 6-3.4 6-7.6 6c-.9 0-1.7-.1-2.5-.3l-3.7 2 .8-3.1a6.6 6.6 0 0 1-2.2-4.6Z" stroke-linejoin="round" /></svg>
          <span style="font-size: 16px; color: #22303f;">Email to referring provider</span>
          <span style="margin-left: auto; font-size: 14px; color: #7c8798;">Yesterday</span>
        </div>
        <div style="display: flex; align-items: center; gap: 13px; padding: 9px 4px; border-radius: 7px; cursor: pointer;" style-hover="background: #eff3fa;">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#5a677d" stroke-width="1.7" style="flex: none;"><path d="M4.4 11.2c0-3.3 3.4-6 7.6-6s7.6 2.7 7.6 6-3.4 6-7.6 6c-.9 0-1.7-.1-2.5-.3l-3.7 2 .8-3.1a6.6 6.6 0 0 1-2.2-4.6Z" stroke-linejoin="round" /></svg>
          <span style="font-size: 16px; color: #22303f;">Scheduling template help</span>
          <span style="margin-left: auto; font-size: 14px; color: #7c8798;">Yesterday</span>
        </div>
      </div>

      <div style="margin-top: 22px; font-size: 15px; font-weight: 600; color: #6c7789;">This week</div>
      <div style="margin-top: 10px; border-top: 1px solid #e3e8f0; padding-top: 8px; display: flex; flex-direction: column; gap: 2px;">
        <div style="display: flex; align-items: center; gap: 13px; padding: 9px 4px; border-radius: 7px; cursor: pointer;" style-hover="background: #eff3fa;">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#5a677d" stroke-width="1.7" style="flex: none;"><path d="M4.4 11.2c0-3.3 3.4-6 7.6-6s7.6 2.7 7.6 6-3.4 6-7.6 6c-.9 0-1.7-.1-2.5-.3l-3.7 2 .8-3.1a6.6 6.6 0 0 1-2.2-4.6Z" stroke-linejoin="round" /></svg>
          <span style="font-size: 16px; color: #22303f;">Patient education content</span>
          <span style="margin-left: auto; font-size: 14px; color: #7c8798;">May 12</span>
        </div>
        <div style="display: flex; align-items: center; gap: 13px; padding: 9px 4px; border-radius: 7px; cursor: pointer;" style-hover="background: #eff3fa;">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#5a677d" stroke-width="1.7" style="flex: none;"><path d="M4.4 11.2c0-3.3 3.4-6 7.6-6s7.6 2.7 7.6 6-3.4 6-7.6 6c-.9 0-1.7-.1-2.5-.3l-3.7 2 .8-3.1a6.6 6.6 0 0 1-2.2-4.6Z" stroke-linejoin="round" /></svg>
          <span style="font-size: 16px; color: #22303f;">Care plan summary</span>
          <span style="margin-left: auto; font-size: 14px; color: #7c8798;">May 11</span>
        </div>
        <div style="display: flex; align-items: center; gap: 13px; padding: 9px 4px; border-radius: 7px; cursor: pointer;" style-hover="background: #eff3fa;">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#5a677d" stroke-width="1.7" style="flex: none;"><path d="M4.4 11.2c0-3.3 3.4-6 7.6-6s7.6 2.7 7.6 6-3.4 6-7.6 6c-.9 0-1.7-.1-2.5-.3l-3.7 2 .8-3.1a6.6 6.6 0 0 1-2.2-4.6Z" stroke-linejoin="round" /></svg>
          <span style="font-size: 16px; color: #22303f;">Medication instructions</span>
          <span style="margin-left: auto; font-size: 14px; color: #7c8798;">May 10</span>
        </div>
      </div>

      <div style="margin-top: 26px; height: 58px; border: 1px solid #d7dee9; border-radius: 10px; background: #fff; display: flex; align-items: center; gap: 12px; padding: 0 18px; cursor: pointer;" style-hover="background: #f3f7fd; border-color: #b9c9e4;">
        <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#12459b" stroke-width="1.7"><circle cx="12" cy="12" r="8.4" /><path d="M12 7.6V12l3 1.9" stroke-linecap="round" /></svg>
        <span style="font-size: 17px; font-weight: 600; color: #12459b;">View all history</span>
      </div>
    </aside>

    <main style="padding: 34px 76px 0 118px; display: flex; flex-direction: column;">
      <h1 style="margin: 0; font-size: 40px; font-weight: 700; letter-spacing: -0.02em; color: #12459b;">Welcome to Kaiser Safe AI</h1>
      <p style="margin: 14px 0 0; font-size: 19px; line-height: 1.45; color: #2b3546; text-wrap: pretty;">
        Use this page just like ChatGPT for your everyday work.<br />
        <span style="color: #1a63d6; font-weight: 700;">PLCY</span> handles the governance behind the scenes.
      </p>

      <div style="margin-top: 26px; border: 1px solid #dbe2ec; border-radius: 13px; background: #fff; box-shadow: 0 2px 5px rgba(20, 40, 80, 0.05); padding: 24px 26px 20px; display: flex; flex-direction: column; gap: 22px;">
        <div style="font-size: 20px; color: #7c8798;">Ask anything or choose a workflow...</div>
        <div style="display: flex; align-items: flex-end; justify-content: space-between; gap: 20px;">
          <div style="height: 48px; border: 1px solid #d7dee9; border-radius: 9px; display: flex; align-items: center; gap: 10px; padding: 0 18px; cursor: pointer; background: #fff;" style-hover="background: #f3f7fd; border-color: #b9c9e4;">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#3b475c" stroke-width="1.7"><path d="M16.4 7.3 9 14.7a2.6 2.6 0 0 0 3.7 3.7l7.2-7.2a4.4 4.4 0 0 0-6.2-6.2L6 12.7a6.2 6.2 0 0 0 8.8 8.8" stroke-linecap="round" stroke-linejoin="round" /></svg>
            <span style="font-size: 17px; color: #22303f;">Attach file</span>
          </div>
          <div style="width: 64px; height: 47px; border-radius: 9px; background: #b9d0ee; display: grid; place-items: center;">
            <svg width="25" height="25" viewBox="0 0 24 24" fill="#fff"><path d="M3.4 11.6 20.6 4l-7.6 17.2-2-6.8-7.6-2.8Z" /></svg>
          </div>
        </div>
      </div>

      <div style="margin-top: 26px; display: flex; align-items: center; justify-content: space-between;">
        <div style="display: flex; align-items: center; gap: 9px;">
          <span style="font-size: 19px; font-weight: 600; color: #1b2432;">Start with a Kaiser-approved prompt</span>
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#8b95a6" stroke-width="1.8"><circle cx="12" cy="12" r="8.6" /><path d="M12 11v5.4" stroke-linecap="round" /><circle cx="12" cy="8" r="0.9" fill="#8b95a6" stroke="none" /></svg>
        </div>
        <div style="display: flex; align-items: center; gap: 9px; cursor: pointer;">
          <span style="font-size: 17px; font-weight: 600; color: #1a63d6;">View all prompts</span>
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#1a63d6" stroke-width="1.8"><path d="M4.8 12h14M14 7l5 5-5 5" stroke-linecap="round" stroke-linejoin="round" /></svg>
        </div>
      </div>

      <div style="margin-top: 16px; display: grid; grid-template-columns: repeat(6, 1fr); gap: 16px;">
        <div style="border: 1px solid #dbe2ec; border-radius: 11px; background: #fff; padding: 17px 15px; display: flex; align-items: center; gap: 12px; cursor: pointer;" style-hover="border-color: #b9c9e4; box-shadow: 0 2px 6px rgba(20,40,80,.07);">
          <div style="width: 38px; height: 38px; flex: none; border-radius: 9px; background: #e8f0fc; display: grid; place-items: center;">
            <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#1a63d6" stroke-width="1.6"><circle cx="12" cy="8.6" r="3.1" /><path d="M6.2 19.4a5.8 5.8 0 0 1 11.6 0" stroke-linecap="round" /></svg>
          </div>
          <span style="font-size: 15px; font-weight: 600; line-height: 1.28; color: #22303f;">Draft patient instructions</span>
        </div>
        <div style="border: 1px solid #dbe2ec; border-radius: 11px; background: #fff; padding: 17px 15px; display: flex; align-items: center; gap: 12px; cursor: pointer;" style-hover="border-color: #b9c9e4; box-shadow: 0 2px 6px rgba(20,40,80,.07);">
          <div style="width: 38px; height: 38px; flex: none; border-radius: 9px; background: #e6f4ec; display: grid; place-items: center;">
            <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#1d8a4e" stroke-width="1.6"><path d="M6.6 3.8h7.1l4 4v12.4H6.6V3.8Z" stroke-linejoin="round" /><path d="M9.4 12h6M9.4 15.4h6" stroke-linecap="round" /></svg>
          </div>
          <span style="font-size: 15px; font-weight: 600; line-height: 1.28; color: #22303f;">Summarize a document</span>
        </div>
        <div style="border: 1px solid #dbe2ec; border-radius: 11px; background: #fff; padding: 17px 15px; display: flex; align-items: center; gap: 12px; cursor: pointer;" style-hover="border-color: #b9c9e4; box-shadow: 0 2px 6px rgba(20,40,80,.07);">
          <div style="width: 38px; height: 38px; flex: none; border-radius: 9px; background: #f0eafc; display: grid; place-items: center;">
            <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#7a45d6" stroke-width="1.6"><path d="M12 3.6 19 6v6c0 4-3 7.2-7 8.4-4-1.2-7-4.4-7-8.4V6l7-2.4Z" stroke-linejoin="round" /><path d="m9 12 2.2 2.2L15 10.4" stroke-linecap="round" stroke-linejoin="round" /></svg>
          </div>
          <span style="font-size: 15px; font-weight: 600; line-height: 1.28; color: #22303f;">Policy Q&amp;A</span>
        </div>
        <div style="border: 1px solid #dbe2ec; border-radius: 11px; background: #fff; padding: 17px 15px; display: flex; align-items: center; gap: 12px; cursor: pointer;" style-hover="border-color: #b9c9e4; box-shadow: 0 2px 6px rgba(20,40,80,.07);">
          <div style="width: 38px; height: 38px; flex: none; border-radius: 9px; background: #fdeee6; display: grid; place-items: center;">
            <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#dd6b20" stroke-width="1.6"><rect x="3.8" y="6" width="16.4" height="12" rx="1.8" /><path d="m4.4 7.2 7.6 5.6 7.6-5.6" stroke-linejoin="round" /></svg>
          </div>
          <span style="font-size: 15px; font-weight: 600; line-height: 1.28; color: #22303f;">Draft internal message</span>
        </div>
        <div style="border: 1px solid #dbe2ec; border-radius: 11px; background: #fff; padding: 17px 15px; display: flex; align-items: center; gap: 12px; cursor: pointer;" style-hover="border-color: #b9c9e4; box-shadow: 0 2px 6px rgba(20,40,80,.07);">
          <div style="width: 38px; height: 38px; flex: none; border-radius: 9px; background: #e4f4f5; display: grid; place-items: center;">
            <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#0e8a94" stroke-width="1.6"><rect x="4" y="5.6" width="16" height="14.4" rx="2" /><path d="M4 10h16M8.6 3.6v3.6M15.4 3.6v3.6" stroke-linecap="round" /></svg>
          </div>
          <span style="font-size: 15px; font-weight: 600; line-height: 1.28; color: #22303f;">Scheduling support</span>
        </div>
        <div style="border: 1px solid #dbe2ec; border-radius: 11px; background: #fff; padding: 17px 15px; display: flex; align-items: center; gap: 12px; cursor: pointer;" style-hover="border-color: #b9c9e4; box-shadow: 0 2px 6px rgba(20,40,80,.07);">
          <div style="width: 38px; height: 38px; flex: none; border-radius: 9px; display: grid; place-items: center;">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#5a677d" stroke-width="1.7"><circle cx="8" cy="9" r="2.6" /><circle cx="15.6" cy="9" r="2.6" /><circle cx="8" cy="16" r="2.6" /><circle cx="15.6" cy="16" r="2.6" /></svg>
          </div>
          <span style="font-size: 15px; font-weight: 600; line-height: 1.28; color: #22303f;">View all prompts</span>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#5a677d" stroke-width="1.8" style="margin-left: auto; flex: none;"><path d="m9.5 6 6 6-6 6" stroke-linecap="round" stroke-linejoin="round" /></svg>
        </div>
      </div>

      <div style="margin-top: 30px; padding-top: 28px; border-top: 1px solid #e3e8f0; display: grid; grid-template-columns: repeat(3, 1fr); gap: 32px;">
        <div style="border: 1px solid #dbe2ec; border-radius: 11px; background: #fff; padding: 15px 18px; display: flex; align-items: center; gap: 15px;">
          <div style="width: 44px; height: 44px; flex: none; border-radius: 10px; background: #e8f0fc; display: grid; place-items: center;">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1a4fa0" stroke-width="1.6"><path d="M12 3.6 19 6v6c0 4-3 7.2-7 8.4-4-1.2-7-4.4-7-8.4V6l7-2.4Z" stroke-linejoin="round" /><path d="m9 12 2.2 2.2L15 10.4" stroke-linecap="round" stroke-linejoin="round" /></svg>
          </div>
          <div style="display: flex; flex-direction: column; gap: 2px;">
            <span style="font-size: 17px; color: #46536a;">Active Policy Pack</span>
            <span style="font-size: 21px; font-weight: 700; color: #12459b;">HIPAA</span>
          </div>
          <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#8b95a6" stroke-width="1.8" style="margin-left: auto; flex: none;"><circle cx="12" cy="12" r="8.6" /><path d="M12 11v5.4" stroke-linecap="round" /><circle cx="12" cy="8" r="0.9" fill="#8b95a6" stroke="none" /></svg>
        </div>
        <div style="border: 1px solid #dbe2ec; border-radius: 11px; background: #fff; padding: 15px 18px; display: flex; align-items: center; gap: 15px;">
          <div style="width: 44px; height: 44px; flex: none; display: grid; place-items: center;">
            <svg width="27" height="27" viewBox="0 0 24 24" fill="none" stroke="#1d8a4e" stroke-width="1.7"><path d="M4 5.6h3.6l9 12.8H20" stroke-linecap="round" /><path d="M4 18.4h3.6l3.2-4.6" stroke-linecap="round" /><path d="M16.6 4.4 20 5.6l-1.2 3.4M16.6 19.6l3.4-1.2-1.2-3.4" stroke-linecap="round" stroke-linejoin="round" /></svg>
          </div>
          <div style="display: flex; flex-direction: column; gap: 2px;">
            <span style="font-size: 17px; color: #46536a;">Auto Route</span>
            <span style="font-size: 21px; font-weight: 700; color: #1d8a4e;">On</span>
          </div>
          <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#8b95a6" stroke-width="1.8" style="margin-left: auto; flex: none;"><circle cx="12" cy="12" r="8.6" /><path d="M12 11v5.4" stroke-linecap="round" /><circle cx="12" cy="8" r="0.9" fill="#8b95a6" stroke="none" /></svg>
        </div>
        <div style="border: 1px solid #dbe2ec; border-radius: 11px; background: #fff; padding: 15px 18px; display: flex; align-items: center; gap: 15px;">
          <div style="width: 44px; height: 44px; flex: none; border-radius: 10px; background: #eef3fb; display: grid; place-items: center;">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#1a4fa0" stroke-width="1.4"><circle cx="12" cy="12" r="4.2" /><ellipse cx="12" cy="12" rx="9" ry="4.2" /><ellipse cx="12" cy="12" rx="9" ry="4.2" transform="rotate(60 12 12)" /><ellipse cx="12" cy="12" rx="9" ry="4.2" transform="rotate(120 12 12)" /></svg>
          </div>
          <div style="display: flex; flex-direction: column; gap: 2px;">
            <span style="font-size: 17px; color: #46536a;">Approved ChatGPT Models</span>
            <span style="font-size: 21px; font-weight: 700; color: #12459b;">3 connected</span>
          </div>
          <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#8b95a6" stroke-width="1.8" style="margin-left: auto; flex: none;"><circle cx="12" cy="12" r="8.6" /><path d="M12 11v5.4" stroke-linecap="round" /><circle cx="12" cy="8" r="0.9" fill="#8b95a6" stroke="none" /></svg>
        </div>
      </div>

      <div style="margin-top: 26px; margin-bottom: 34px; border: 1px solid #cfdcef; border-radius: 13px; background: #f6f9fe; padding: 30px 36px 34px; display: grid; grid-template-columns: 1fr 1fr; gap: 56px;">
        <div style="display: flex; flex-direction: column; gap: 22px;">
          <div style="display: flex; gap: 18px;">
            <div style="width: 56px; height: 56px; flex: none; border-radius: 50%; background: #e3ecfa; display: grid; place-items: center;">
              <svg width="27" height="27" viewBox="0 0 24 24" fill="none" stroke="#1a4fa0" stroke-width="1.6"><rect x="5" y="10.4" width="14" height="9.2" rx="2.2" /><path d="M8.4 10.4V8a3.6 3.6 0 0 1 7.2 0v2.4" stroke-linecap="round" /><circle cx="12" cy="15" r="1.4" /></svg>
            </div>
            <div style="display: flex; flex-direction: column; gap: 8px;">
              <span style="font-size: 21px; font-weight: 700; color: #12459b;">What PLCY does</span>
              <p style="margin: 0; font-size: 17px; line-height: 1.5; color: #2b3546; text-wrap: pretty;">PLCY automatically classifies, redacts, routes, validates, and <strong style="font-weight: 700;">logs AI activity</strong> so you can work normally while Kaiser stays secure and compliant.</p>
            </div>
          </div>
          <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 18px; padding-left: 4px;">
            <div style="display: flex; flex-direction: column; align-items: center; gap: 9px; text-align: center;">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#1a4fa0" stroke-width="1.5"><path d="M6.4 3.8h7.2l4 4v12.4H6.4V3.8Z" stroke-linejoin="round" /><circle cx="10.4" cy="13.4" r="2" /><path d="M14 12.6h3.2M14 15.4h3.2" stroke-linecap="round" /></svg>
              <span style="font-size: 14px; line-height: 1.3; color: #46536a;">Detects &amp; redacts sensitive data</span>
            </div>
            <div style="display: flex; flex-direction: column; align-items: center; gap: 9px; text-align: center;">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#1a4fa0" stroke-width="1.5"><circle cx="6.6" cy="12" r="2.4" /><circle cx="17" cy="6.6" r="2.4" /><circle cx="17" cy="17.4" r="2.4" /><path d="m8.8 10.8 6-3M8.8 13.2l6 3" stroke-linecap="round" /></svg>
              <span style="font-size: 14px; line-height: 1.3; color: #46536a;">Routes to approved models</span>
            </div>
            <div style="display: flex; flex-direction: column; align-items: center; gap: 9px; text-align: center;">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#1a4fa0" stroke-width="1.5"><path d="M12 3.8 18.6 6v6c0 3.8-2.8 6.8-6.6 8-3.8-1.2-6.6-4.2-6.6-8V6L12 3.8Z" stroke-linejoin="round" /><path d="m9.2 12 2.1 2.1 3.5-3.6" stroke-linecap="round" stroke-linejoin="round" /></svg>
              <span style="font-size: 14px; line-height: 1.3; color: #46536a;">Applies Kaiser policy (HIPAA)</span>
            </div>
            <div style="display: flex; flex-direction: column; align-items: center; gap: 9px; text-align: center; border-left: 1px solid #d7e2f1; padding-left: 18px;">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#1a4fa0" stroke-width="1.5"><path d="M6.4 3.8h7.2l4 4v12.4H6.4V3.8Z" stroke-linejoin="round" /><path d="M9.6 11.4h5M9.6 14.6h5" stroke-linecap="round" /></svg>
              <span style="font-size: 14px; line-height: 1.3; color: #46536a;">Logs activity for safety &amp; quality</span>
            </div>
          </div>
        </div>

        <div style="display: flex; gap: 18px;">
          <div style="width: 56px; height: 56px; flex: none; border-radius: 50%; background: #e3ecfa; display: grid; place-items: center;">
            <svg width="27" height="27" viewBox="0 0 24 24" fill="none" stroke="#1a4fa0" stroke-width="1.6"><path d="M4 5.6h3.6l9 12.8H20" stroke-linecap="round" /><path d="M4 18.4h3.6l3.2-4.6" stroke-linecap="round" /><path d="M16.6 4.4 20 5.6l-1.2 3.4M16.6 19.6l3.4-1.2-1.2-3.4" stroke-linecap="round" stroke-linejoin="round" /></svg>
          </div>
          <div style="display: flex; flex-direction: column; gap: 8px; align-items: flex-start;">
            <span style="font-size: 21px; font-weight: 700; color: #12459b;">Auto Route</span>
            <p style="margin: 0; font-size: 17px; line-height: 1.5; color: #2b3546; text-wrap: pretty;">PLCY selects the best approved ChatGPT model for each request based on <strong style="font-weight: 700;">policy, data sensitivity</strong>, and use case. You don't need to choose a model.</p>
            <div style="margin-top: 16px; height: 50px; border: 1px solid #cfdcef; border-radius: 9px; background: #fff; display: flex; align-items: center; padding: 0 24px; cursor: pointer;" style-hover="background: #eef4fd; border-color: #b9c9e4;">
              <span style="font-size: 17px; font-weight: 600; color: #12459b;">Learn more about Auto Route</span>
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>

  <footer style="grid-column: 1 / -1; border-top: 1px solid #e3e8f0; background: #fbfcfe; padding: 22px 76px 26px 118px; display: flex; gap: 16px; align-items: flex-start;">
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6c7789" stroke-width="1.6" style="flex: none; margin-top: 3px;"><rect x="5.4" y="10.6" width="13.2" height="8.8" rx="2" /><path d="M8.6 10.6V8.2a3.4 3.4 0 0 1 6.8 0v2.4" stroke-linecap="round" /></svg>
    <p style="margin: 0; max-width: 900px; font-size: 16px; line-height: 1.5; color: #46536a; text-wrap: pretty;">For Kaiser employees. Governed by Kaiser policy. PLCY supports configured AI governance controls but does not guarantee HIPAA or other compliance. AI outputs should be reviewed before use. <a href="#" style="font-weight: 600;">Learn more</a></p>
  </footer>
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props="{&quot;$preview&quot;:{&quot;width&quot;:1536,&quot;height&quot;:1080}}"></script>
</body>
</html>
