"use client";

import { useState, useEffect } from "react";

import { Toaster, toast } from "react-hot-toast";

import { Copy, Plus, Pencil } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  saveIcon,
  createCssFile,
  getCssFiles,
  editIcon,
} from "@/actions/icons";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

interface IconData {
  className: string;
  type: "svg" | "background";
  file: string;
  svg: string;
}

export default function CreateIcon() {
  const [svg, setSvg] = useState("");
  const [className, setClassName] = useState("");
  const [displayType, setDisplayType] = useState<"svg" | "background">("svg");
  const [icons, setIcons] = useState<IconData[]>([]);
  const [cssFiles, setCssFiles] = useState<string[]>([]);
  const [selectedFile, setSelectedFile] = useState("");
  const [newFileName, setNewFileName] = useState("");
  const [editingIcon, setEditingIcon] = useState<IconData | null>(null);

  useEffect(() => {
    loadCssFiles();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const loadCssFiles = async () => {
    const files = await getCssFiles();

    setCssFiles(files);

    if (files.length > 0 && !selectedFile) {
      setSelectedFile(files[0]);
    }

    loadAllIcons(files);
  };

  const loadAllIcons = async (files: string[]) => {
    const allIcons: IconData[] = [];

    for (const file of files) {
      const fileIcons = await loadIconsFromFile(file);

      allIcons.push(...fileIcons);
    }

    setIcons(allIcons);
  };

  const loadIconsFromFile = async (fileName: string): Promise<IconData[]> => {
    const response = await fetch(`/${fileName}`);
    const css = await response.text();
    const iconRegex = /\.([\w-]+)\s*{([^}]*)}/g;
    let match;
    const loadedIcons: IconData[] = [];

    while ((match = iconRegex.exec(css)) !== null) {
      const [, className, styles] = match;
      const type = styles.includes("mask-image") ? "svg" : "background";
      const svgMatch = styles.match(/url$$"data:image\/svg\+xml,(.*?)"$$/);
      const svg = svgMatch ? decodeURIComponent(svgMatch[1]) : "";

      loadedIcons.push({ className, type, file: fileName, svg });
    }

    return loadedIcons;
  };

  const isValidSVG = (svgString: string) => {
    const parser = new DOMParser();
    const doc = parser.parseFromString(svgString, "image/svg+xml");
    const errorElement = doc.querySelector("parsererror");

    return !errorElement;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!svg.trim()) {
      toast.error("SVG data is required");

      return;
    }

    if (!className.trim()) {
      toast.error("Class name is required");

      return;
    }

    if (!isValidSVG(svg)) {
      toast.error("Invalid SVG data");

      return;
    }

    if (!selectedFile) {
      toast.error("Please select a CSS file");

      return;
    }

    const formData = new FormData();

    formData.append("svg", svg);
    formData.append("className", className);
    formData.append("displayType", displayType);
    formData.append("fileName", selectedFile);

    let result;

    if (editingIcon) {
      result = await editIcon(formData);
    } else {
      result = await saveIcon(formData);
    }

    if (result.success) {
      toast.success(result.message);
      setSvg("");
      setClassName("");
      setEditingIcon(null);
      loadCssFiles(); // Reload all icons after adding or editing
    } else {
      toast.error(result.message);
    }
  };

  const copyToClipboard = (iconClass: string, type: "svg" | "background") => {
    const textToCopy =
      type === "svg"
        ? `<i className="${iconClass} w-6 h-6 text-black" />`
        : `<i className="${iconClass} w-6 h-6" />`;

    navigator.clipboard.writeText(textToCopy).then(
      () => {
        toast.success("Copied to clipboard!");
      },
      () => {
        toast.error("Failed to copy");
      }
    );
  };

  const handleCreateFile = async () => {
    if (!newFileName.trim()) {
      toast.error("File name is required");

      return;
    }

    const result = await createCssFile(newFileName);

    if (result.success) {
      toast.success(result.message);
      setNewFileName("");
      loadCssFiles();
    } else {
      toast.error(result.message);
    }
  };

  const handleEditIcon = (icon: IconData) => {
    setEditingIcon(icon);
    setSvg(icon.svg);
    setClassName(icon.className);
    setDisplayType(icon.type);
    setSelectedFile(icon.file);
  };

  return (
    <div className="container mx-auto p-4">
      <Toaster position="top-right" />
      <Card className="w-full px-[150px] mx-auto">
        <CardHeader>
          <CardTitle>
            {editingIcon ? "Edit Icon" : "Create Custom Icon"}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="svg">SVG Data</Label>
              <Textarea
                id="svg"
                value={svg}
                onChange={(e) => setSvg(e.target.value)}
                placeholder="Paste your SVG data here"
                required
                className="min-h-[100px]"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="className">Icon Class Name</Label>
              <Input
                type="text"
                id="className"
                value={className}
                onChange={(e) => setClassName(e.target.value)}
                placeholder="e.g., my-custom-icon"
                required
              />
            </div>
            <div className="space-y-2">
              <Label>Display Type</Label>
              <RadioGroup
                value={displayType}
                onValueChange={(value: string) =>
                  setDisplayType(value as "svg" | "background")
                }
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="svg" id="svg" />
                  <Label htmlFor="svg">SVG</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="background" id="background" />
                  <Label htmlFor="background">Background Image</Label>
                </div>
              </RadioGroup>
            </div>
            <div className="space-y-2">
              <Label>Select CSS File</Label>
              <div className="flex space-x-2">
                <Select onValueChange={setSelectedFile} value={selectedFile}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select a file" />
                  </SelectTrigger>
                  <SelectContent>
                    {cssFiles.map((file) => (
                      <SelectItem key={file} value={file}>
                        {file}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="outline" size="icon">
                      <Plus className="h-4 w-4" />
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Create New CSS File</DialogTitle>
                    </DialogHeader>
                    <div className="flex items-center space-x-2">
                      <Input
                        value={newFileName}
                        onChange={(e) => setNewFileName(e.target.value)}
                        placeholder="Enter file name"
                      />
                      <Button onClick={handleCreateFile}>Create</Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </div>
            <Button type="submit" className="text-white">
              {editingIcon ? "Update Icon" : "Save Icon"}
            </Button>
            {editingIcon && (
              <Button
                type="button"
                variant="outline"
                onClick={() => setEditingIcon(null)}
              >
                Cancel Edit
              </Button>
            )}
          </form>
        </CardContent>
      </Card>

      <Card className="w-full px-[150px] mx-auto mt-8">
        <CardHeader>
          <CardTitle>All Created Icons</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {icons.map((icon, index) => (
              <div
                key={index}
                className="flex flex-col items-center justify-center p-4 border rounded hover:bg-gray-50 transition-colors"
              >
                <div className="relative w-12 h-12 mb-2 flex">
                  <i
                    className={`${icon.className} size-full ${
                      icon.type === "svg" ? "text-black" : ""
                    }`}
                  />
                </div>
                <Badge variant="outline" className="mb-2">
                  {icon.type}
                </Badge>
                <span className="text-xs text-gray-500 mb-1">{icon.file}</span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => copyToClipboard(icon.className, icon.type)}
                    className="text-sm text-gray-600 hover:text-gray-900 flex items-center gap-1 transition-colors"
                    aria-label={`Copy ${icon.className} to clipboard`}
                  >
                    <span>{icon.className}</span>
                    <Copy size={14} />
                  </button>
                  <button
                    onClick={() => handleEditIcon(icon)}
                    className="text-sm text-blue-600 hover:text-blue-800 flex items-center gap-1 transition-colors"
                    aria-label={`Edit ${icon.className}`}
                  >
                    <Pencil size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
