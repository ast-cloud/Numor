"use client";
import { useState, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Building2, Mail, Pencil, Save, X, Phone, FileText, MapPin, Upload, Trash2 } from "lucide-react";
import Image from "next/image";



const CompanyCard = ({ organization }) => {

    const { toast } = useToast();
    const [isEditingCompany, setIsEditingCompany] = useState(false);


    const fileInputRef = useRef<HTMLInputElement>(null);


    const [initialCompanyData, setInitialCompanyData] = useState({
        name: organization?.name || "",
        address: organization?.address || "",
        taxId: organization?.taxId || "",
        email: organization?.email || "",
        phone: organization?.phone || "",
    });
    const [companyData, setCompanyData] = useState({
        name: organization?.name || "",
        address: organization?.address || "",
        taxId: organization?.taxId || "",
        email: organization?.email || "",
        phone: organization?.phone || "",
    });

    const [companyLogo, setCompanyLogo] = useState<string | null>(null);


    const handleSaveCompany = async () => {
        // if (user) {
        //   user.company = companyData.companyName;
        // }
        let res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_HOST}/api/organization/update`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
            },
            credentials: "include",
            body: JSON.stringify(companyData),
        });

        if (!res.ok) {
            toast({
                title: "Error",
                description: "Failed to update company details.",
            });
        }

        res = await res.json();

        if(res["success"]===true) {
            setIsEditingCompany(false);
            setInitialCompanyData({ ...companyData });
            toast({
                title: "Company details saved",
                description: "Your company information has been updated successfully.",
            });
            }
        else {
            toast({
                title: "Error",
                description: "Failed to update company details.",
            });
        }
    };


    const handleCancelCompany = () => {
        setCompanyData({
        name: initialCompanyData?.name || "",
        address: initialCompanyData?.address || "",
        taxId: initialCompanyData?.taxId || "",
        email: initialCompanyData?.email || "",
        phone: initialCompanyData?.phone || "",
        });
        setIsEditingCompany(false);
    };

    const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
        if (file.size > 2 * 1024 * 1024) {
            toast({
            title: "File too large",
            description: "Please upload an image smaller than 2MB.",
            variant: "destructive",
            });
            return;
        }
        const reader = new FileReader();
        reader.onloadend = () => {
            setCompanyLogo(reader.result as string);
            toast({
            title: "Logo uploaded",
            description: "Your company logo has been updated.",
            });
        };
        reader.readAsDataURL(file);
        }
    };

    const handleRemoveLogo = () => {
        setCompanyLogo(null);
        if (fileInputRef.current) {
        fileInputRef.current.value = "";
        }
        toast({
        title: "Logo removed",
        description: "Your company logo has been removed.",
        });
    };

    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between">
            <div className="space-y-1">
                <CardTitle className="text-xl font-semibold">Company Details</CardTitle>
                <CardDescription className="text-sm">Your business information for invoices and documents</CardDescription>
            </div>
            {!isEditingCompany ? (
                <Button variant="outline" size="sm" className="h-7 text-xs px-2.5" onClick={() => setIsEditingCompany(true)}>
                <Pencil className="w-3 h-3 mr-1.5" />
                Edit
                </Button>
            ) : (
                <div className="flex gap-2">
                <Button variant="outline" size="sm" className="h-7 text-xs px-2.5" onClick={handleCancelCompany}>
                    <X className="w-3 h-3 mr-1.5" />
                    Cancel
                </Button>
                <Button size="sm" className="h-7 text-xs px-2.5" onClick={handleSaveCompany}>
                    <Save className="w-3 h-3 mr-1.5" />
                    Save
                </Button>
                </div>
            )}
            </CardHeader>
            <CardContent className="space-y-6">
            {/* Company Logo Upload */}
            <div className="space-y-3">
                <Label className="flex items-center gap-2">
                <Upload className="w-4 h-4 text-muted-foreground" />
                Company Logo
                </Label>
                <div className="flex items-center gap-4">
                <div className="w-24 h-24 border-2 border-dashed border-border rounded-lg flex items-center justify-center bg-muted/30 overflow-hidden">
                    {companyLogo ? (
                    <Image
                        src={companyLogo}
                        alt="Company logo"
                        className="w-full h-full object-contain"
                    />
                    ) : (
                    <Building2 className="w-10 h-10 text-muted-foreground/50" />
                    )}
                </div>
                <div className="flex flex-col gap-2">
                    <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleLogoUpload}
                    className="hidden"
                    id="logo-upload"
                    />
                    <Button
                    variant="outline"
                    size="sm"
                    className="h-7 text-xs px-2"
                    onClick={() => fileInputRef.current?.click()}
                    >
                    <Upload className="w-3 h-3 mr-1.5" />
                    Upload
                    </Button>
                    {companyLogo && (
                    <Button
                        variant="ghost"
                        size="sm"
                        className="h-7 text-xs px-2 text-destructive hover:text-destructive hover:bg-destructive/10"
                        onClick={handleRemoveLogo}
                    >
                        <Trash2 className="w-3 h-3 mr-1.5" />
                        Remove
                    </Button>
                    )}
                    <p className="text-xs text-muted-foreground">PNG, JPG up to 2MB</p>
                </div>
                </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-2">
                <Label htmlFor="companyName" className="flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-muted-foreground" />
                    Company Name
                </Label>
                {isEditingCompany ? (
                    <Input
                    id="companyName"
                    value={companyData.name}
                    onChange={(e) => setCompanyData({ ...companyData, name: e.target.value })}
                    placeholder="Enter company name"
                    />
                ) : (
                    <p className="text-sm py-2 px-3 bg-muted/50 rounded-md">
                    {companyData.name || "Not set"}
                    </p>
                )}
                </div>

                <div className="space-y-2">
                <Label htmlFor="taxId" className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-muted-foreground" />
                    Tax ID / GST Number
                </Label>
                {isEditingCompany ? (
                    <Input
                    id="taxId"
                    value={companyData.taxId}
                    onChange={(e) => setCompanyData({ ...companyData, taxId: e.target.value })}
                    placeholder="Enter tax ID"
                    />
                ) : (
                    <p className="text-sm py-2 px-3 bg-muted/50 rounded-md">
                    {companyData.taxId || "Not set"}
                    </p>
                )}
                </div>

                <div className="space-y-2">
                <Label htmlFor="companyEmail" className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-muted-foreground" />
                    Company Email
                </Label>
                {isEditingCompany ? (
                    <Input
                    id="companyEmail"
                    type="email"
                    value={companyData.email}
                    onChange={(e) => setCompanyData({ ...companyData, email: e.target.value })}
                    placeholder="Enter company email"
                    />
                ) : (
                    <p className="text-sm py-2 px-3 bg-muted/50 rounded-md">
                    {companyData.email || "Not set"}
                    </p>
                )}
                </div>

                <div className="space-y-2">
                <Label htmlFor="companyPhone" className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-muted-foreground" />
                    Phone Number
                </Label>
                {isEditingCompany ? (
                    <Input
                    id="companyPhone"
                    type="tel"
                    value={companyData.phone}
                    onChange={(e) => setCompanyData({ ...companyData, phone: e.target.value })}
                    placeholder="Enter phone number"
                    />
                ) : (
                    <p className="text-sm py-2 px-3 bg-muted/50 rounded-md">
                    {companyData.phone || "Not set"}
                    </p>
                )}
                </div>

                <div className="space-y-2 md:col-span-2">
                <Label htmlFor="address" className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-muted-foreground" />
                    Address
                </Label>
                {isEditingCompany ? (
                    <Textarea
                    id="address"
                    value={companyData.address}
                    onChange={(e) => setCompanyData({ ...companyData, address: e.target.value })}
                    placeholder="Enter company address"
                    rows={3}
                    />
                ) : (
                    <p className="text-sm py-2 px-3 bg-muted/50 rounded-md min-h-[60px] whitespace-pre-wrap">
                    {companyData.address || "Not set"}
                    </p>
                )}
                </div>
            </div>
            </CardContent>
        </Card>
    )
}


export default CompanyCard;