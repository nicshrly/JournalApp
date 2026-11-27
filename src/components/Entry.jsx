import './Entry.css'
import DeleteModal from './DeleteModal';
import { moods } from './moods';
import { useState } from 'react';
import { ColumnLayout } from "@/components/newspapercn/column-layout";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

const Entry = ({ data, onUpdate, onDelete }) => {

  const [openModal, setOpenModal] = useState(false);
  const [title, setTitle] = useState(data.title);
  const [body, setBody] = useState(data.body);
  const [mood, setMood] = useState(data.mood);
  const [editing, setEditing] = useState(false);

  const isBodyEmpty = body.trim() === '';

  const moodItems = [
    { value: "none", label: "No Mood" },
    ...moods.map((m) => ({ value: m, label: m })),
  ];

  const handleDelete = async() => {
    try{
      const res = await fetch(`http://localhost:5000/entries/${data._id}`, {
        method: 'DELETE'
      });

      if(!res.ok){
        throw new Error('Delete failed: ', res.status);
      }

      onDelete();
    }
    catch(err){
      console.error(err);
    }
  }

  const handleUpdate = async(e) => {
    e.preventDefault();

    try{
      const res = await fetch(`http://localhost:5000/entries/${data._id}`, {
        method: 'PUT',
        headers: {'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          mood,
          body
        })
      });

      if (!res.ok){
        throw new Error(`Edit failed: ${res.status}`);
      }

      const saved = await res.json();
      setEditing(false);
      onUpdate(saved);
    }
    catch(err){
      console.error(err);
    }
  };

  if (editing) {
    return (
      <form
        className="entry-container flex min-h-0 flex-1 flex-col px-8 py-6"
        onSubmit={handleUpdate}
      >
        <Input
          className="title h-auto py-2 text-3xl font-bold md:text-4xl border-b-0 focus-visible:border-b-0"
          variant="editorial"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Untitled"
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

        <Separator variant="ornamental" className="my-4" />

        <Textarea
          className="body flex-1 border-b-0 mt-4"
          variant="letter"
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="What's on your mind?"
        />

        <div className="m-4 flex gap-4">
          <Button type="submit" variant="secondary" className="update w-28" disabled={isBodyEmpty}>
            Save
          </Button>
          <Button
            type="button"
            variant="outline"
            className="cancel w-28"
            onClick={() => {
              setTitle(data.title);
              setBody(data.body);
              setMood(data.mood);
              setEditing(false);
            }}
          >
            Cancel
          </Button>
        </div>
      </form>
    );
  }

  return (
    <div className='flex min-h-0 flex-1 flex-col px-8 py-6'>
      <div className="flex items-center justify-between gap-4 pb-2">
        {data.mood && <Badge variant="section">{data.mood}</Badge>}
        <p className="date ml-auto">{data.date}</p>
      </div>
      <Separator variant='double'></Separator>
      <h2 className='text-4xl font-bold py-6'>{data.title}</h2>
      <ColumnLayout className='flex-1 min-h-0 overflow-x-auto' columns={2} gap="lg" rule="thick" dropCap balanceColumns={false} justified>
        <p className='entry-body'>{data.body}</p>
      </ColumnLayout>
      <div className='mt-6'>
        <Button className='mr-4 w-28' variant='outline' onClick={() => setEditing(true)}>Edit</Button>
        <Button className='w-28' variant='destructive' onClick={() => setOpenModal(true)}>Delete</Button>
      </div>

      <DeleteModal
        open={openModal}
        message="Are you sure you want to delete this entry? This can't be undone."
        onConfirm={handleDelete}
        onCancel={() => setOpenModal(false)}
      />
    </div>
  )
};

export default Entry