'use client';

import { addDoc, collection, deleteDoc, doc, getDocs, updateDoc } from 'firebase/firestore';
import Image from 'next/image';
import { useCallback, useEffect, useState } from 'react';
import { db } from '../my-firebase.config';

type Item = { id: string; inputText: string };

async function loadItemsFromFirestore(): Promise<Item[]> {
  const snapshot = await getDocs(collection(db, 'items'));
  return snapshot.docs.map((d) => ({
    id: d.id,
    inputText: (d.data().inputText as string | undefined) ?? '',
  }));
}

export default function Home() {
  const [inputText, setInputText] = useState('');
  const [items, setItems] = useState<Item[]>([]);

  const refreshItems = useCallback(async () => {
    setItems(await loadItemsFromFirestore());
  }, []);

  useEffect(() => {
    let cancelled = false;
    void loadItemsFromFirestore().then((next) => {
      if (!cancelled) setItems(next);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const handleAdd = async () => {
    const text = inputText.trim();
    if (!text) return;
    await addDoc(collection(db, 'items'), { inputText: text });
    setInputText('');
    await refreshItems();
  };

  const handleDelete = async (id: string) => {
    if (!id) return;
    await deleteDoc(doc(db, 'items', id));
    await refreshItems();
  };

  const handleEdit = async (id: string) => {
    const editValue = prompt('Enter the new value');
    if (editValue == null || editValue.trim() === '') return;
    await updateDoc(doc(db, 'items', id), { inputText: editValue.trim() });
    await refreshItems();
  };

  return (
    <div
      className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-
    screen p-8 pb-20 gap-16 sm:p-20"
    >
      <h1>NextJS Firebase</h1>
      <input type="text" className="border-2" value={inputText} onChange={(e) => setInputText(e.target.value)} />
      <button className="border p-2" onClick={handleAdd}>
        Agregar
      </button>
      <ul>
        {items.map((item) => (
          <li key={item.inputText}>
            {item.inputText}
            <button
              className="p-2 border bg-yellow-500 text-white cursor-pointer"
              onClick={() => {
                handleEdit(item.id);
              }}
            >
              Edit
            </button>
            <button
              className="p-2 border bg-red-500 text-white cursor-pointer"
              onClick={() => {
                handleDelete(item.id);
              }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

