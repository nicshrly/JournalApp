import { useState } from 'react';
import './NewEntry.css';
import { moods } from './moods';
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

const NewEntry = ({ onEntryAdded }) => {
  const date = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [mood, setMood] = useState('');

  const isBodyEmpty = body.trim() === '';

  const moodItems = [
    { value: "none", label: "No Mood" },
    ...moods.map((m) => ({ value: m, label: m })),
  ];

  const handleSubmit = async(e) => {
    e.preventDefault();

    if(isBodyEmpty) return;

    try{
      const res = await fetch('http://localhost:5000/entries', {
        method:'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          title: title || 'Untitled', 
          body, 
          mood, 
          date
        })
      });

      if(!res.ok){
        throw new Error('Request failed: ', res.status);
      }

      const saved = await res.json();
      console.log('Saved:', saved);

      // reset form
      setTitle('');
      setBody('');
      setMood('');

      onEntryAdded(saved);
    }
    catch(error){
      console.error(error);
    }
  };

  return (
    <form className="entry-container flex h-full flex-col px-8 py-6" onSubmit={handleSubmit}>
      <Input
        className='title h-auto py-2 text-3xl font-bold md:text-4xl border-b-0 focus-visible:border-b-0'
        variant='editorial'
        type='text'
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder='Untitled'
      />

      <Select
        items={moodItems}
        value={mood || "none"}
        onValueChange={(v) => setMood(!v || v === "none" ? "" : v)}
      >
        <SelectTrigger variant="classified" className="mood ml-2.5 text-base w-28">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {moodItems.map((m) => (
            <SelectItem key={m.value} value={m.value}>
              {m.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Separator variant="ornamental" className='my-4'/>

      <Textarea
        className="body flex-1 border-b-0 mt-4"
        variant="letter"
        value={body}
        onChange={(e) => setBody(e.target.value)}
        placeholder="What's on your mind?"
      />

      <Button variant='secondary' className='submit m-4 w-28' disabled={isBodyEmpty} onClick={handleSubmit}>Save</Button>
    </form>
  )
};

export default NewEntry;