import { useCallback, useEffect } from "react";

const useKeybinding = (keyCombination: string, callback: () => void) => {
  const handleKeyDown = useCallback(
    (event: any) => {
      // Check if the target is an input field, textarea, or content-editable element,
      // to prevent shortcuts from triggering while the user is typing.
      const target = event.target;
      if (
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.isContentEditable
      ) {
        return;
      }

      const { key, ctrlKey, shiftKey, altKey, metaKey } = event;
      const pressedCombination = [
        ctrlKey && "Ctrl",
        shiftKey && "Shift",
        altKey && "Alt",
        metaKey && "Meta",
        key,
      ]
        .filter(Boolean)
        .join("+");

      if (pressedCombination === keyCombination) {
        event.preventDefault(); // Prevent default browser behavior (e.g., Ctrl+S to save).
        callback();
      }
    },
    [keyCombination, callback]
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [handleKeyDown]);
};

export default useKeybinding;
