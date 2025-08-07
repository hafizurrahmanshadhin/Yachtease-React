import { useEffect, useRef, useState } from 'react';
import leftArrow from '../assets/leftArrow.svg';
import paraOne from '../assets/paraOne.svg';
import paraThree from '../assets/paraThree.svg';
import paraTwo from '../assets/paraTwo.svg';
import rightArrow from '../assets/rightArrow.svg';
import setting from '../assets/setting.svg';
import textBold from '../assets/textBold.svg';
import textFormat from '../assets/textFormat.svg';
import textItalic from '../assets/textItalic.svg';
import textUnderline from '../assets/textUnderline.svg';

export default function TextEditor({ name, form }) {
  const editorRef = useRef(null);

  useEffect(() => {
    if (name && form && form?.getValues?.(name)) {
      editorRef.current.innerHTML = form.getValues(name);
    }
  }, []);

  // Text formatting functions
  const applyBold = () => {
    document.execCommand('bold');
    saveEditorState();
  };

  const applyItalic = () => {
    document.execCommand('italic');
    saveEditorState();
  };

  const applyUnderline = () => {
    document.execCommand('underline');
    saveEditorState();
  };

  // Align text to the left
  const alignLeft = () => {
    document.execCommand('justifyLeft', false, null);
    saveEditorState();
  };

  // Align text to the right
  const alignRight = () => {
    document.execCommand('justifyRight', false, null);
    saveEditorState();
  };

  // Justify text
  const justifyText = () => {
    document.execCommand('justifyFull', false, null);
    saveEditorState();
  };

  const [history, setHistory] = useState(['']); // Initialize with empty string or initial content
  const [redoHistory, setRedoHistory] = useState([]);

  const saveEditorState = () => {
    // Save the current content of the editor to the history array
    const editorContent = editorRef.current.innerHTML;
    setHistory((prevHistory) => [...prevHistory, editorContent]);
    setRedoHistory([]); // Clear redo history when new edit is made
  };

  const handleUndo = () => {
    if (history.length > 1) {
      // Pop the last state from the history stack and set it as the editor content
      const newHistory = [...history];
      const lastState = newHistory.pop(); // Remove the last state
      setRedoHistory([lastState, ...redoHistory]); // Add to redo history
      setHistory(newHistory); // Update history
      editorRef.current.innerHTML = newHistory[newHistory.length - 1]; // Set the editor content
    }
  };

  const handleRedo = () => {
    if (redoHistory.length > 0) {
      // Pop the last redo state and push it back to the history stack
      const newRedoHistory = [...redoHistory];
      const redoState = newRedoHistory.shift(); // Remove the first redo state
      setHistory([...history, redoState]); // Add it to history
      setRedoHistory(newRedoHistory); // Update redo history
      editorRef.current.innerHTML = redoState; // Set the editor content to redo state
    }
  };

  return (
    <div className="flex flex-col rounded-md border-[0.5px] border-white/40 opacity-60 bg-[#091820] z-0">
      <div className="flex items-center justify-between p-4 border-b-[0.5px] border-white/40">
        <div className="w-full flex items-center justify-between">
          <div className="flex items-center justify-between">
            <div className="flex gap-0 sm:gap-2 lg:gap-5 mr-6 sm:mr-8 md:mr-12 lg:mr-16">
              <img
                src={textBold}
                alt="Bold"
                className="hover:bg-white/70 p-0 lg:p-2 rounded-full cursor-pointer"
                onClick={applyBold}
              />
              <img
                src={textItalic}
                alt="Italic"
                className="hover:bg-white/70 p-0 lg:p-2 rounded-full cursor-pointer"
                onClick={applyItalic}
              />
              <img
                src={textUnderline}
                alt="Underline"
                className="hover:bg-white/70 p-0 lg:p-2 rounded-full cursor-pointer"
                onClick={applyUnderline}
              />
              <img
                src={textFormat}
                alt="Format"
                className="hover:bg-white/70 p-0 lg:p-2 rounded-full cursor-pointer"
              />
            </div>
            <div className="flex gap-2 sm:gap-2 lg:gap-5">
              <img
                src={paraOne}
                alt="Left Align"
                className="hover:bg-white/70 p-0 lg:p-2 rounded-full cursor-pointer"
                onClick={alignLeft} // Align Left
              />
              <img
                src={paraTwo}
                alt="Right Align"
                className="hover:bg-white/70 p-0 lg:p-2 rounded-full cursor-pointer"
                onClick={alignRight} // Align Right
              />
              <img
                src={paraThree}
                alt="Justify"
                className="hover:bg-white/70 p-0 lg:p-2 rounded-full cursor-pointer"
                onClick={justifyText} // Justify
              />
            </div>
          </div>
          <div className="w-1/2 flex items-center justify-end gap-2 sm:gap-3 lg:gap-5">
            <img
              src={leftArrow}
              alt="Undo"
              className="hover:bg-white/70 p-0 lg:p-2 rounded-full cursor-pointer"
              onClick={handleUndo} // Undo
            />
            <img
              src={rightArrow}
              alt="Redo"
              className="hover:bg-white/70 p-0 lg:p-2 rounded-full cursor-pointer"
              onClick={handleRedo} // Redo
            />
            <img
              src={setting}
              alt="Settings"
              className="hover:bg-white/70 p-0 lg:p-2 rounded-full cursor-pointer"
            />
          </div>
        </div>
      </div>
      <div className="p-3">
        <div
          ref={editorRef}
          contentEditable
          onInput={() => {
            if (name && form) {
              form.setValue(name, editorRef.current.innerHTML);
            }
          }}
          className="opacity-60 outline-none bg-[#091820] text-light text-sm leading-[21px] tracking-[-0.14px] w-full"
          style={{ minHeight: '150px' }}
        />
      </div>
    </div>
  );
}
