"use client";

import { useState, useTransition } from "react";
import { Button } from "@/components/ui/Button";
import { createClient } from "@/lib/supabase/client";
import { saveMenuItem } from "./actions";

type Props = {
  categories: { id: string; name: string }[];
  item?: {
    id: string;
    name: string;
    description: string;
    priceNaira: number;
    categoryId: string;
    prepInfo: string;
    image: string;
    isPopular: boolean;
    isAvailable: boolean;
  };
};

const inputClass =
  "mt-1 w-full border border-line bg-white px-3 py-2.5 text-base focus:border-chili";

// Phone photos can be 5 MB or more. Shrink to 1200px before uploading.
async function shrink(file: File, maxSize = 1200): Promise<Blob> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, maxSize / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  return await new Promise<Blob>((resolve, reject) =>
    canvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new Error("Could not read photo"))),
      "image/webp",
      0.85,
    ),
  );
}

export function MenuItemForm({ categories, item }: Props) {
  const [image, setImage] = useState(item?.image ?? "");
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [pending, startTransition] = useTransition();

  async function onPickImage(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setError("");
    if (!file.type.startsWith("image/")) {
      setError("Please choose a photo.");
      return;
    }
    setUploading(true);
    try {
      const blob = await shrink(file);
      const supabase = createClient();
      const { data: userData } = await supabase.auth.getUser();
      const userId = userData.user?.id;
      if (!userId) throw new Error("Not signed in");

      const ext =
        blob.type === "image/webp" ? "webp" : blob.type === "image/jpeg" ? "jpg" : "png";
      const path = `${userId}/${crypto.randomUUID()}.${ext}`;
      const { error: uploadError } = await supabase.storage
        .from("menu-images")
        .upload(path, blob, { contentType: blob.type, cacheControl: "31536000" });
      if (uploadError) throw uploadError;

      const { data } = supabase.storage.from("menu-images").getPublicUrl(path);
      setImage(data.publicUrl);
    } catch {
      setError("Could not upload the photo. Check your connection and try again.");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  }

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    const formData = new FormData(e.currentTarget);
    startTransition(async () => {
      const result = await saveMenuItem(formData);
      if (result?.error) setError(result.error);
    });
  }

  return (
    <form onSubmit={onSubmit} className="max-w-xl space-y-5">
      <input type="hidden" name="id" value={item?.id ?? ""} />
      <input type="hidden" name="image" value={image} />

      <div>
        <label htmlFor="name" className="text-sm font-medium">Name</label>
        <input id="name" name="name" required defaultValue={item?.name} className={inputClass} />
      </div>

      <div>
        <label htmlFor="description" className="text-sm font-medium">Description</label>
        <textarea id="description" name="description" rows={3} defaultValue={item?.description} className={inputClass} />
      </div>

      <div>
        <label htmlFor="price" className="text-sm font-medium">Price (₦)</label>
        <input
          id="price"
          name="price"
          required
          inputMode="decimal"
          defaultValue={item ? String(item.priceNaira) : ""}
          placeholder="2500"
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="categoryId" className="text-sm font-medium">Category</label>
        <select id="categoryId" name="categoryId" required defaultValue={item?.categoryId ?? ""} className={inputClass}>
          <option value="" disabled>Choose a category</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="prepInfo" className="text-sm font-medium">
          Preparation time <span className="font-normal text-muted">(optional)</span>
        </label>
        <input id="prepInfo" name="prepInfo" defaultValue={item?.prepInfo} placeholder="Ready in 20 to 30 minutes" className={inputClass} />
      </div>

      <div>
        <p className="text-sm font-medium">Photo</p>
        {image && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={image} alt="" className="mt-2 size-32 object-cover" />
        )}
        <input
          type="file"
          accept="image/*"
          onChange={onPickImage}
          disabled={uploading}
          className="mt-2 block w-full text-base"
        />
        {uploading && <p className="mt-1 text-sm text-muted">Uploading photo...</p>}
        {image && !uploading && (
          <button type="button" onClick={() => setImage("")} className="mt-1 py-2 text-sm text-muted underline">
            Remove photo
          </button>
        )}
      </div>

      <label className="flex items-center gap-3 text-base">
        <input type="checkbox" name="isAvailable" defaultChecked={item?.isAvailable ?? true} className="size-5" />
        Available to order
      </label>
      <label className="flex items-center gap-3 text-base">
        <input type="checkbox" name="isPopular" defaultChecked={item?.isPopular ?? false} className="size-5" />
        Show in "Popular right now"
      </label>

      {error && <p role="alert" className="text-base text-chili">{error}</p>}

      <Button type="submit" className="w-full" disabled={pending || uploading}>
        {pending ? "Saving..." : item ? "Save changes" : "Add item"}
      </Button>
    </form>
  );
}