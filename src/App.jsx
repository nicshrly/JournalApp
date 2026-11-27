import './App.css'
import NewEntry from './components/NewEntry';
import Entry from './components/Entry'
import { useState, useEffect } from 'react';
import { Masthead } from "@/components/newspapercn/masthead";
import { Button } from "@/components/ui/button";
import {
  SidebarProvider,
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";

function App() {

  const [entries, setEntries] = useState([]);
  const [create, setCreate] = useState(true);
  const [entry, setEntry] = useState();

  async function loadEntries(){
    try{
      const response = await fetch('http://localhost:5000/entries');

      if(!response.ok){
        throw new Error('Loading entries failed')
      }
      const data = await response.json();
      setEntries(data);
    }
    catch(error){
      console.error(error);
    }
  }

  useEffect(() => {
    loadEntries();
  }, []);

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel className="font-serif text-sm font-bold uppercase tracking-wider text-muted-foreground">Entries</SidebarGroupLabel>
            <Separator variant="dashed"/>
            <SidebarGroupContent>
              <div className="px-2 py-3">
                <Button variant="outline" className="w-full" onClick={() => setCreate(true)}>
                  New
                </Button>
              </div>
              <SidebarMenu>
                {[...entries].reverse().map((e) => (
                  <SidebarMenuItem key={e._id}>
                    <SidebarMenuButton
                      className="
                        text-muted-foreground
                        hover:bg-transparent hover:text-foreground
                        data-active:bg-sidebar-accent data-active:text-sidebar-accent-foreground
                        data-active:hover:bg-sidebar-accent data-active:hover:text-sidebar-accent-foreground
                      "
                      isActive={!create && entry?._id === e._id}
                      onClick={() => {
                        setCreate(false);
                        setEntry(e);
                      }}
                    >
                      <span>{e.title}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>

      <SidebarInset className='h-svh overflow-hidden'>
        <header>
          <SidebarTrigger />
          <Masthead
            title="The Journal"
            tagline="All the Thoughts That's Fit to Print"
            date={new Date()}
            volume={1}
            issueNumber={1}
            variant="tabloid"
          />
        </header>

        <main className="flex min-h-0 flex-1 flex-col p-4">
          {create || !entry ? (
            <NewEntry
              onEntryAdded={(saved) => {
                loadEntries();
                setEntry(saved);
                setCreate(false);
              }}
            />
          ) : (
            <Entry
              key={entry._id}
              data={entry}
              onDelete={() => {
                loadEntries();
                setEntry(undefined);
                setCreate(true);
              }}
              onUpdate={(saved) => {
                loadEntries();
                setEntry({ ...entry, ...saved });
              }}
            />
          )}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}

export default App
