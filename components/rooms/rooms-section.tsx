"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { ChangeEvent } from "react";
import { ImagePlus, Pencil, Plus, Search, Trash2, Upload, X } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { createRoom, deleteRoom, getRoomDashboardData, getRooms, updateRoom } from "@/services/client/website-builder/rooms/room.api";
import { getRoomFloors, type RoomFloorApiItem } from "@/services/client/website-builder/rooms/room-floor.api";
import {
  getRoomFacilityCategories,
  type RoomFacilityCategory,
} from "@/services/client/website-builder/rooms/room-facility-category.api";
import {
  getRoomFacilityItems,
  type RoomFacilityItemApiItem,
} from "@/services/client/website-builder/rooms/room-facility-item.api";
import { getRoomTypes } from "@/services/client/website-builder/rooms/room-type.api";
import { getRestaurantMenuItems, type RestaurantMenuItem } from "@/services/client/website-builder/restro-menu.api";
import FacilityCard from "@/components/website-builder/builders/home-builder/facility-card";
import { AddNewRoomModal } from "@/components/client/rooms/contents/modals/add-new-room";
import { RoomsStatCards } from "@/components/client/rooms/cards/rooms-stat-cards";
import type { RoomApiItem } from "@/types/client/website-builder/room-payload.types";
import type { RoomTypeApiItem } from "@/types/client/website-builder/room-categories.types";
import { BACKEND_URL } from "@/apiConfig/backendURL";

type RoomManagerProps = {
  showAddButton?: boolean;
  showHeader?: boolean;
  openAddSignal?: number;
};

type RoomMode = "add" | "edit";

type RoomFormValues = {
  name: string;
  roomNumber: string;
  roomTypeId: string;
  floorId: string;
  price: string;
  capacity: string;
  facilityIds: string[];
  menuItemIds: string[];
  mainImage: File | null;
};

type RoomViewModel = RoomApiItem & {
  roomTypeId: number;
  roomTypeName: string;
  floorId: number;
  floorName: string;
  facilityItemIds: string[];
  facilityNames: string[];
  imageUrl: string | null;
};

let cachedRooms: RoomApiItem[] | null = null;
let cachedRoomTypes: RoomTypeApiItem[] | null = null;
let cachedFloors: RoomFloorApiItem[] | null = null;
let cachedFacilityCategories: RoomFacilityCategory[] | null = null;
let cachedFacilityItems: RoomFacilityItemApiItem[] | null = null;

const displayValue = (value: number | string | undefined | null) =>
  value === undefined || value === null ? "" : String(value);

const getImageUrl = (value: string | File | null | undefined) => {
  if (!value || value instanceof File) {
    return null;
  }

  if (value.startsWith("http")) {
    return value;
  }

  const baseUrl = BACKEND_URL.replace(/\/$/, "");
  const imagePath = value.startsWith("/") ? value : `/${value}`;

  return `${baseUrl}${imagePath}`;
};

function RoomFormDialog({
  open,
  mode,
  room,
  roomTypes,
  floors,
  facilityCategories,
  facilityItems,
  isSaving,
  onOpenChange,
  onSubmit,
}: {
  open: boolean;
  mode: RoomMode;
  room: RoomViewModel | null;
  roomTypes: RoomTypeApiItem[];
  floors: RoomFloorApiItem[];
  facilityCategories: RoomFacilityCategory[];
  facilityItems: RoomFacilityItemApiItem[];
  isSaving: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (values: RoomFormValues) => Promise<void>;
}) {
  const [name, setName] = useState("");
  const [roomNumber, setRoomNumber] = useState("");
  const [roomTypeId, setRoomTypeId] = useState("");
  const [floorId, setFloorId] = useState("");
  const [price, setPrice] = useState("");
  const [capacity, setCapacity] = useState("");
  const [facilityIds, setFacilityIds] = useState<string[]>([]);
  const [menuItemIds, setMenuItemIds] = useState<string[]>([]);
  const [menuItems, setMenuItems] = useState<RestaurantMenuItem[]>([]);
  const [mainImage, setMainImage] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const isEditMode = mode === "edit";

  useEffect(() => {
    if (!open) {
      setName("");
      setRoomNumber("");
      setRoomTypeId("");
      setFloorId("");
      setPrice("");
      setCapacity("");
      setFacilityIds([]);
      setMenuItemIds([]);
      setMainImage(null);
      setPreviewUrl(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }

      return;
    }

    setName(room?.name ?? "");
    setRoomNumber(room?.room_number ?? "");
    setRoomTypeId(displayValue(room?.roomTypeId));
    setFloorId(displayValue(room?.floorId));
    setPrice(String(room?.price ?? ""));
    setCapacity(String(room?.capacity ?? ""));
    setFacilityIds(room?.facilityItemIds ?? []);
    
    const initialMenuItems = (room as any)?.menu_items ?? [];
    const mappedMenuItems = initialMenuItems.map((item: any) => {
      if (typeof item === 'object' && item !== null) {
        return String(item.id);
      }
      return String(item);
    });
    setMenuItemIds(mappedMenuItems);
    
    setMainImage(null);
    setPreviewUrl(getImageUrl(room?.main_image));

    // Fetch menu items when opening
    getRestaurantMenuItems()
      .then((items) => setMenuItems(items))
      .catch(() => setMenuItems([]));
  }, [open, room]);

  const groupedFacilities = useMemo(() => {
    return facilityCategories.map((category) => ({
      category,
      items: facilityItems.filter((item) => item.category === category.id),
    }));
  }, [facilityCategories, facilityItems]);

  const toggleFacility = (facilityId: string) => {
    setFacilityIds((previous) =>
      previous.includes(facilityId)
        ? previous.filter((item) => item !== facilityId)
        : [...previous, facilityId],
    );
  };

  const toggleMenuItem = (menuItemId: string) => {
    setMenuItemIds((previous) =>
      previous.includes(menuItemId)
        ? previous.filter((item) => item !== menuItemId)
        : [...previous, menuItemId],
    );
  };

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] ?? null;
    setMainImage(file);
    setPreviewUrl(file ? URL.createObjectURL(file) : null);
  };

  const handleSubmit = async () => {
    const nextName = name.trim();
    const nextRoomNumber = roomNumber.trim();

    if (!nextName || !nextRoomNumber || !roomTypeId || !floorId || !price.trim() || !capacity.trim()) {
      toast.error("Please fill in all required room fields");
      return;
    }

    await onSubmit({
      name: nextName,
      roomNumber: nextRoomNumber,
      roomTypeId,
      floorId,
      price,
      capacity,
      facilityIds,
      menuItemIds,
      mainImage,
    });

    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent onOpenAutoFocus={(e) => e.preventDefault()} className="max-h-[90vh] w-[95vw] max-w-[calc(100%-2rem)] sm:max-w-5xl gap-0 overflow-y-auto rounded-none p-0 [&>button:last-child]:hidden">
        <DialogHeader className="border-b border-border px-6 py-4">
          <DialogTitle className="text-2xl font-semibold text-foreground">
            {isEditMode ? "Edit Room" : "Add New Room"}
          </DialogTitle>
          <DialogDescription className="sr-only">Create or update a room entry.</DialogDescription>
        </DialogHeader>

        <div className="space-y-5 px-6 py-5">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="room-name">Room Name</Label>
              <Input id="room-name" value={name} onChange={(event) => setName(event.target.value)} placeholder="Room name" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="room-number">Room Number</Label>
              <Input id="room-number" value={roomNumber} onChange={(event) => setRoomNumber(event.target.value)} placeholder="Room number" />
            </div>
            <div className="space-y-2">
              <Label>Room Type</Label>
              <Select value={roomTypeId} onValueChange={setRoomTypeId}>
                <SelectTrigger>
                  <SelectValue placeholder="Select room type" />
                </SelectTrigger>
                <SelectContent>
                  {roomTypes.map((roomType) => (
                    <SelectItem key={roomType.id} value={String(roomType.id)}>
                      {roomType.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Floor</Label>
              <Select value={floorId} onValueChange={setFloorId}>
                <SelectTrigger>
                  <SelectValue placeholder="Select floor" />
                </SelectTrigger>
                <SelectContent>
                  {floors.map((floor) => (
                    <SelectItem key={floor.id} value={String(floor.id)}>
                      {floor.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="room-price">Price</Label>
              <Input id="room-price" type="number" value={price} onChange={(event) => setPrice(event.target.value)} placeholder="Price" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="room-capacity">Capacity</Label>
              <Input id="room-capacity" type="number" value={capacity} onChange={(event) => setCapacity(event.target.value)} placeholder="Capacity" />
            </div>
          </div>

          <div className="space-y-2">
            <div>
              <Label className="text-sm font-medium text-foreground block mb-2">
                Room Image
              </Label>

              <input ref={fileInputRef} type="file" accept="image/png,image/jpeg,image/jpg" className="hidden" onChange={handleFileChange} />

              {previewUrl ? (
                <div className="relative overflow-hidden rounded-md border border-border">
                  <img
                    src={previewUrl}
                    alt="Room preview"
                    className="h-44 w-full object-cover"
                  />
                  {previewUrl && (
                    <button
                      type="button"
                      onClick={() => {
                        setMainImage(null);
                        setPreviewUrl(null);
                        if (fileInputRef.current) {
                          fileInputRef.current.value = "";
                        }
                      }}
                      className="absolute right-2 top-2 rounded-sm bg-white/90 p-1 text-foreground shadow hover:bg-white"
                      aria-label="Remove image"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="flex min-h-44 w-full cursor-pointer flex-col items-center justify-center border border-dashed border-border p-8 transition-colors hover:border-foreground/50 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  <Upload className="mb-2 h-8 w-8 text-muted-foreground" />
                  <p className="text-center text-base text-foreground">
                    Click or drag and drop to upload a file
                  </p>
                  <p className="mt-1 text-center text-xs text-muted-foreground">
                    PNG, JPEG (Max 5 MB)
                  </p>
                </button>
              )}
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label>Facilities</Label>
              <p className="text-xs text-muted-foreground">{facilityIds.length} selected</p>
            </div>
            <Separator />
            <div className="space-y-4">
              {groupedFacilities.map(({ category, items }) => (
                <div key={category.id} className="space-y-2">
                  <h4 className="text-sm font-medium text-foreground">{category.name}</h4>
                  <div className="flex flex-wrap gap-2">
                    {items.map((facility) => {
                      const isSelected = facilityIds.includes(String(facility.id));

                      return (
                        <FacilityCard
                          key={facility.id}
                          label={facility.name}
                          selected={isSelected}
                          onClick={() => toggleFacility(String(facility.id))}
                        />
                      );
                    })}
                    {items.length === 0 && <p className="text-sm text-muted-foreground">No facilities in this category</p>}
                  </div>
                </div>
              ))}
              {groupedFacilities.length === 0 && <p className="text-sm text-muted-foreground">No facilities available</p>}
            </div>
          </div>

          {menuItems.length > 0 && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label>Room Menu Items</Label>
                <p className="text-xs text-muted-foreground">{menuItemIds.length} selected</p>
              </div>
              <Separator />
              <div className="flex flex-wrap gap-2">
                {menuItems.map((menuItem) => {
                  const isSelected = menuItemIds.includes(String(menuItem.id));

                  return (
                    <FacilityCard
                      key={menuItem.id}
                      label={menuItem.name}
                      selected={isSelected}
                      onClick={() => toggleMenuItem(String(menuItem.id))}
                    />
                  );
                })}
              </div>
            </div>
          )}

          <div className="flex items-center justify-end gap-2 border-t border-border pt-4">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="button" onClick={() => void handleSubmit()} disabled={isSaving} className="gap-2 bg-primary-6 text-white hover:bg-primary-7">
              {isSaving ? "Saving..." : isEditMode ? "Update Room" : "Add Room"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default function RoomsSection({ showAddButton = true, showHeader = true, openAddSignal }: RoomManagerProps) {
  const [rooms, setRooms] = useState<RoomApiItem[]>(() => cachedRooms ?? []);
  const [roomTypes, setRoomTypes] = useState<RoomTypeApiItem[]>(() => cachedRoomTypes ?? []);
  const [floors, setFloors] = useState<RoomFloorApiItem[]>(() => cachedFloors ?? []);
  const [facilityCategories, setFacilityCategories] = useState<RoomFacilityCategory[]>(() => cachedFacilityCategories ?? []);
  const [facilityItems, setFacilityItems] = useState<RoomFacilityItemApiItem[]>(() => cachedFacilityItems ?? []);
  const [dashboardData, setDashboardData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(
    () => cachedRooms === null || cachedRoomTypes === null || cachedFloors === null || cachedFacilityCategories === null || cachedFacilityItems === null,
  );
  const [isSaving, setIsSaving] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [floorFilter, setFloorFilter] = useState("all");
  const [roomTypeFilter, setRoomTypeFilter] = useState("all");
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<RoomMode>("add");
  const [editingRoom, setEditingRoom] = useState<RoomViewModel | null>(null);
  const [roomToDelete, setRoomToDelete] = useState<RoomViewModel | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const lastHandledSignalRef = useRef<number | undefined>(openAddSignal);

  const loadData = useCallback(async (forceRefresh = false) => {
    setIsLoading(true);

    try {
      const [fetchedRooms, fetchedRoomTypes, fetchedFloors, fetchedFacilityCategories, fetchedFacilityItems, fetchedDashboardData] = await Promise.all([
        cachedRooms && !forceRefresh ? Promise.resolve(cachedRooms) : getRooms(),
        cachedRoomTypes && !forceRefresh ? Promise.resolve(cachedRoomTypes) : getRoomTypes(),
        cachedFloors && !forceRefresh ? Promise.resolve(cachedFloors) : getRoomFloors(),
        cachedFacilityCategories && !forceRefresh ? Promise.resolve(cachedFacilityCategories) : getRoomFacilityCategories(),
        cachedFacilityItems && !forceRefresh ? Promise.resolve(cachedFacilityItems) : getRoomFacilityItems(),
        getRoomDashboardData().catch(() => null),
      ]);

      cachedRooms = fetchedRooms;
      cachedRoomTypes = fetchedRoomTypes;
      cachedFloors = fetchedFloors;
      cachedFacilityCategories = fetchedFacilityCategories;
      cachedFacilityItems = fetchedFacilityItems;

      setRooms(fetchedRooms);
      setRoomTypes(fetchedRoomTypes);
      setFloors(fetchedFloors);
      setFacilityCategories(fetchedFacilityCategories);
      setFacilityItems(fetchedFacilityItems);
      if (fetchedDashboardData?.data) {
        setDashboardData(fetchedDashboardData.data);
      }
    } catch (error) {
      console.error("Failed to load rooms data:", error);
      toast.error("Failed to load rooms");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  useEffect(() => {
    if (typeof openAddSignal === "number" && openAddSignal > 0 && openAddSignal !== lastHandledSignalRef.current) {
      setIsAddModalOpen(true);
    }

    lastHandledSignalRef.current = openAddSignal;
  }, [openAddSignal]);

  useEffect(() => {
    const handleRoomsChanged = () => {
      void loadData(true);
    };

    window.addEventListener("rooms-changed", handleRoomsChanged);
    return () => {
      window.removeEventListener("rooms-changed", handleRoomsChanged);
    };
  }, [loadData]);

  const roomTypeMap = useMemo(() => new Map(roomTypes.map((roomType) => [roomType.id, roomType])), [roomTypes]);
  const floorMap = useMemo(() => new Map(floors.map((floor) => [floor.id, floor])), [floors]);
  const facilityMap = useMemo(() => new Map(facilityItems.map((facility) => [facility.id, facility])), [facilityItems]);

  const roomRows = useMemo<RoomViewModel[]>(() => {
    return rooms.map((room) => {
      const roomTypeId = typeof room.room_type === "object" && room.room_type !== null ? Number((room.room_type as any).id) : Number(room.room_type);
      const roomType = roomTypeMap.get(roomTypeId) ?? null;
      const roomTypeName = typeof room.room_type === "object" && room.room_type !== null ? (room.room_type as any).name : roomType?.name ?? `Type ${room.room_type}`;

      const floorId = typeof room.floor === "object" && room.floor !== null ? Number((room.floor as any).id) : Number(room.floor);
      const floor = floorMap.get(floorId) ?? null;
      const floorName = typeof room.floor === "object" && room.floor !== null ? (room.floor as any).name : floor?.name ?? `Floor ${room.floor}`;

      const facilityItemIds = (room.facilities ?? []).map((facility) => {
        if (typeof facility === "object" && facility !== null) {
          return String((facility as any).id);
        }
        return String(facility);
      });

      const facilityNames = (room.facilities ?? [])
        .map((facility) => {
          if (typeof facility === "object" && facility !== null) {
            return (facility as any).name;
          }
          return facilityMap.get(Number(facility))?.name;
        })
        .filter((name): name is string => Boolean(name));

      return {
        ...room,
        roomTypeId,
        roomTypeName,
        floorId,
        floorName,
        facilityItemIds,
        facilityNames,
        imageUrl: getImageUrl(room.main_image),
      };
    });
  }, [rooms, roomTypeMap, floorMap, facilityMap]);

  const filteredRooms = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    return roomRows.filter((room) => {
      const searchMatch =
        query === "" ||
        room.name.toLowerCase().includes(query)

      const floorMatch = floorFilter === "all" || String(room.floorId) === floorFilter;
      const roomTypeMatch = roomTypeFilter === "all" || String(room.roomTypeId) === roomTypeFilter;

      return searchMatch && floorMatch && roomTypeMatch;
    });
  }, [roomRows, searchTerm, floorFilter, roomTypeFilter]);

  const groupedRooms = useMemo(() => {
    const grouped = filteredRooms.reduce<Record<string, RoomViewModel[]>>((accumulator, room) => {
      const key = String(room.floorId);
      if (!accumulator[key]) {
        accumulator[key] = [];
      }
      accumulator[key].push(room);
      return accumulator;
    }, {});

    return Object.entries(grouped)
      .sort(([floorA], [floorB]) => Number(floorA) - Number(floorB))
      .map(([floorId, floorRooms]) => ({
        floorId,
        floorName: floorMap.get(Number(floorId))?.name ?? `Floor ${floorId}`,
        rooms: floorRooms,
      }));
  }, [filteredRooms, floorMap]);

  const stats = useMemo(() => {
    const totalRooms = rooms.length;
    const totalCapacity = rooms.reduce((sum, room) => sum + Number(room.capacity ?? 0), 0);
    const totalTypes = roomTypes.length;
    const totalFacilities = facilityItems.length;

    return [
      { label: "Total Rooms", value: totalRooms },
      { label: "Total Capacity", value: totalCapacity },
      { label: "Room Types", value: totalTypes },
      { label: "Facilities", value: totalFacilities },
    ];
  }, [rooms, roomTypes, facilityItems]);

  const openAddModal = () => {
    setIsAddModalOpen(true);
  };

  const openEditModal = (room: RoomViewModel) => {
    setEditingRoom(room);
    setModalMode("edit");
    setModalOpen(true);
  };

  const handleDeleteRoom = (room: RoomViewModel) => {
    setRoomToDelete(room);
  };

  const confirmDeleteRoom = async () => {
    if (!roomToDelete) return;
    
    setIsSaving(true);

    try {
      await deleteRoom(roomToDelete.slug);
      void loadData(true);
      toast.success("Room deleted successfully");
      setRoomToDelete(null);
    } catch (error) {
      console.error("Failed to delete room:", error);
      toast.error("Failed to delete room");
    } finally {
      setIsSaving(false);
    }
  };

  const handleSubmit = async (values: RoomFormValues) => {
    setIsSaving(true);

    try {
      if (modalMode === "edit" && editingRoom) {
        await updateRoom(editingRoom.slug, {
          name: values.name,
          room_number: values.roomNumber,
          room_type: values.roomTypeId,
          floor: values.floorId,
          price: Number(values.price),
          capacity: values.capacity,
          main_image: values.mainImage,
          facilities: values.facilityIds,
          menu_items: values.menuItemIds,
        });
        toast.success("Room updated successfully");
      } else {
        await createRoom({
          name: values.name,
          room_number: values.roomNumber,
          room_type: values.roomTypeId,
          floor: values.floorId,
          price: Number(values.price),
          capacity: values.capacity,
          main_image: values.mainImage,
          facilities: values.facilityIds,
          menu_items: values.menuItemIds,
        });
        toast.success("Room created successfully");
      }

      void loadData(true);
    } catch (error) {
      console.error("Failed to save room:", error);
      toast.error("Failed to save room");
      throw error;
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return <div className="rounded-none border border-border bg-background p-6 text-sm text-muted-foreground">Loading rooms...</div>;
  }

  return (
    <div className="space-y-5">
      {showHeader ? (
        <>
          <div className="flex flex-col gap-4 border-b border-border px-5 py-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-foreground">Rooms</h2>
              <p className="text-sm text-muted-foreground">Manage rooms, room types, floors, and facilities from one place.</p>
            </div>

            {showAddButton ? (
              <Button onClick={openAddModal} className="gap-2 bg-primary-6 text-white hover:bg-primary-7">
                <Plus className="size-4" />
                Add New Room
              </Button>
            ) : null}
          </div>

          {dashboardData ? (
            <div className="px-5">
              <RoomsStatCards
                stats={{
                  totalRooms: dashboardData.total_rooms ?? 0,
                  occupiedRooms: dashboardData.booked_rooms ?? 0,
                  availableRooms: dashboardData.available_rooms ?? 0,
                  mostBookedRoom: dashboardData.most_booked_room?.name ?? "-",
                }}
              />
            </div>
          ) : (
            <div className="grid gap-3 px-5 sm:grid-cols-2 xl:grid-cols-4">
              {stats.map((stat) => (
                <div key={stat.label} className="rounded-none border border-border bg-background p-4">
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="mt-2 text-3xl font-semibold text-foreground">{stat.value}</p>
                </div>
              ))}
            </div>
          )}
        </>
      ) : null}

      <div className="space-y-4 px-5">
        <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_180px_180px]">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input value={searchTerm} onChange={(event) => setSearchTerm(event.target.value)} placeholder="Search by room name" className="pl-9" />
          </div>

          <Select value={floorFilter} onValueChange={setFloorFilter}>
            <SelectTrigger>
              <SelectValue placeholder="All floors" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All floors</SelectItem>
              {floors.map((floor) => (
                <SelectItem key={floor.id} value={String(floor.id)}>
                  {floor.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={roomTypeFilter} onValueChange={setRoomTypeFilter}>
            <SelectTrigger>
              <SelectValue placeholder="All room types" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All room types</SelectItem>
              {roomTypes.map((roomType) => (
                <SelectItem key={roomType.id} value={String(roomType.id)}>
                  {roomType.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-center justify-between gap-3">
          <p className="text-sm text-muted-foreground">{filteredRooms.length} rooms found</p>
          <Button
            variant="ghost"
            onClick={() => {
              setSearchTerm("");
              setFloorFilter("all");
              setRoomTypeFilter("all");
            }}
          >
            Reset filters
          </Button>
        </div>
      </div>

      <div className="space-y-8 px-5 pb-5">
        {groupedRooms.map(({ floorId, floorName, rooms: floorRooms }) => (
          <div key={floorId} className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-medium text-foreground">{floorName}</h3>
              <span className="text-xs text-muted-foreground">{floorRooms.length} rooms</span>
            </div>

            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {floorRooms.map((room) => (
                <div key={room.id} className="overflow-hidden rounded-none border border-border bg-background">
                  <div className="h-44 bg-muted/30">
                    {room.imageUrl ? (
                      <img src={room.imageUrl} alt={room.name} className="h-full w-full object-cover" />
                    ) : (
                      <div className="flex h-full items-center justify-center text-sm text-muted-foreground">No image</div>
                    )}
                  </div>

                  <div className="space-y-3 p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h4 className="text-lg font-medium text-foreground">{room.name}</h4>
                        <p className="text-sm text-muted-foreground">Room No. {room.room_number}</p>
                      </div>
                      <p className="text-lg font-semibold text-foreground">Rs {room.price}</p>
                    </div>

                    <div className="space-y-1 text-sm text-muted-foreground">
                      <p>{room.roomTypeName}</p>
                      <p>Capacity: {room.capacity}</p>
                      <p>Facilities: {room.facilityNames.length > 0 ? room.facilityNames.join(", ") : "-"}</p>
                    </div>

                    <div className="flex gap-2">
                      <Button type="button" variant="outline" className="flex-1 gap-2" onClick={() => openEditModal(room)}>
                        <Pencil className="size-4" />
                        Edit
                      </Button>
                      <Button type="button" variant="outline" className="gap-2" onClick={() => void handleDeleteRoom(room)} disabled={isSaving}>
                        <Trash2 className="size-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

        {filteredRooms.length === 0 && (
          <div className="rounded-none border border-dashed border-border p-10 text-center text-sm text-muted-foreground">
            No rooms found.
          </div>
        )}
      </div>

      <RoomFormDialog
        open={modalOpen}
        mode={modalMode}
        room={editingRoom}
        roomTypes={roomTypes}
        floors={floors}
        facilityCategories={facilityCategories}
        facilityItems={facilityItems}
        isSaving={isSaving}
        onOpenChange={setModalOpen}
        onSubmit={handleSubmit}
      />

      <AddNewRoomModal open={isAddModalOpen} onOpenChange={setIsAddModalOpen} />

      <Dialog open={!!roomToDelete} onOpenChange={(open) => !open && setRoomToDelete(null)}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Delete Room</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete <strong>{roomToDelete?.name}</strong>? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <div className="mt-4 flex justify-end gap-3">
            <Button variant="outline" onClick={() => setRoomToDelete(null)} disabled={isSaving}>
              Cancel
            </Button>
            <Button className="bg-red-600 text-white hover:bg-red-700" onClick={() => void confirmDeleteRoom()} disabled={isSaving}>
              {isSaving ? "Deleting..." : "Delete"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}