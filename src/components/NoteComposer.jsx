import { useState, useEffect, useRef } from "react";
import TextInput from "./TextInput";
import { useNotes } from "../state/notes";

export default function NoteComposer({ songId }) {
    const { createNote } = useNotes();
    const [text, setText] = useState("");
    const ref = useRef(null);

    useEffect(() => {
        ref.current?.querySelector("textarea")?.focus();
    }, [songId]);

    const submit = () => {
        const val = text.trim();
        if (!val) return;
        createNote(val, songId);
        setText("");
    };

    return (
        <div ref={ref}>
            <TextInput
                value={text}
                onChange={(e) => setText(e.target.value)}
                onPlusClick={submit}
                placeholder="Type a lyric..."
                onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                        e.preventDefault();
                        submit();
                    }
                }}
            />
        </div>
    );
}