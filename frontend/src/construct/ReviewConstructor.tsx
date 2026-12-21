import {
    Autocomplete,
    Button,
    Grid,
    MenuItem,
    Rating,
    Select,
    Stack,
    styled,
    TextField,
    Typography,
} from "@mui/material";
import type { ConstructorProps } from "./ConstructContainer";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
    addReview,
    milkOptions,
    tempOptions,
    type Milky,
    type ReviewData,
    type Temperature,
} from "../access/ReviewData";
import { kanayaText } from "../util/Misc";
import { searchLocations, type LocationData } from "../access/LocationData";
import PhotoIcon from "@mui/icons-material/Photo";

const VisuallyHiddenInput = styled("input")({
    clipPath: "inset(50%)",
    height: 1,
    overflow: "hidden",
    position: "absolute",
    bottom: 0,
    left: 0,
    whiteSpace: "nowrap",
    width: 1,
});

function ReviewConstructor({
    submitStatus,
    setSubmitStatus,
    onSubmit: onSuccess,
    token
}: ConstructorProps) {
    const [order, setOrder] = useState<string>("");
    const [milk, setMilk] = useState<Milky>("");
    const [temp, setTemp] = useState<Temperature>("hot");

    const [locationName, setLocationName] = useState<string>("");
    const [locationOptions, setLocationOptions] = useState<LocationData[]>([]);
    const [location, setLocation] = useState<LocationData | null>(null);

    const [rating, setRating] = useState<number>(0);
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const [description, setDescription] = useState<string>("");

    const [showErrors, setShowErrors] = useState<boolean>(false);
    const issuedSubmit = useRef<boolean>(false);

    //Current errors with form
    const errors = {
        //Must have an order
        order: {
            enabled: order.length === 0,
            message: "Order must not be empty.",
        },
        //Location must be selected
        location: {
            enabled: location === null,
            message: "A location must be selected.",
        },
        //Picture must be uploaded
        picture: {
            enabled: imageFile === null,
            message: "A photo must be uploaded.",
        },
        //Must have a description
        description: {
            enabled: description.length === 0,
            message: "Description must not be empty.",
        },
    };

    const handleImageUpload: React.ChangeEventHandler<
        HTMLInputElement,
        HTMLInputElement
    > = useCallback((e) => {
        if (e.target.files && e.target.files.length > 0) {
            setImageFile(e.target.files[0]);
        }
    }, []);

    useEffect(() => {
        if (imageFile) {
            let fr = new FileReader();
            fr.onload = (e) => {
                setImagePreview((e.target?.result as string) ?? null);
            };
            fr.readAsDataURL(imageFile);
        } else {
            setImagePreview(null);
        }
    }, [imageFile]);

    const namesOnly = useMemo(
        () => locationOptions.map((loc) => loc.name),
        [locationOptions],
    );

    useEffect(() => {
        searchLocations({ name: locationName }).then((locations) =>
            setLocationOptions(locations),
        );
    }, [locationName, setLocationOptions]);

    useEffect(() => {
        if (location) {
            setLocationName(location.name);
        }
    }, [location, setLocationName]);

    //Attempt to submit form
    const trySubmit = useCallback(async () => {
        const enabledErrors = Object.values(errors).filter(
            (value) => value.enabled,
        );

        if (enabledErrors.length > 0 || !location || !imageFile) {
            setShowErrors(true);
        } else {
            console.log("Adding new review");

            const newReview: ReviewData = {
                id: "",
                location_id: location.id,
                order: order,
                picture_url: "",
                milk: milk,
                temp: temp,
                rating: rating * 20,
                description: description,
                date: new Date(),
            };

            const result = await addReview(newReview, imageFile, token);

            if (result) {
                //Reset
                setOrder("");
                setMilk("");
                setTemp("hot");

                setLocation(null);
                setLocationName("");
                setLocationOptions([]);

                setRating(0);
                setImageFile(null);
                setDescription("");

                setShowErrors(false);
            }
            //Run on success
            onSuccess(result !== null);
        }
    }, [errors]);

    useEffect(() => {
        //Issue submit
        if (submitStatus && issuedSubmit.current === false) {
            trySubmit();
            //Mark submit as issued
            issuedSubmit.current = true;
            setSubmitStatus(false);
        } else if (!submitStatus) {
            //Unmark submit
            issuedSubmit.current = false;
        }
    }, [submitStatus, setSubmitStatus]);

    return (
        <Grid container spacing={4} sx={{ flexGrow: "1" }}>
            <Grid size={12}>
                <TextField
                    id="order"
                    label="Order"
                    value={order}
                    onChange={(e) => setOrder(e.target.value)}
                    error={showErrors && errors.order.enabled}
                    helperText={
                        showErrors &&
                        errors.order.enabled &&
                        errors.order.message
                    }
                    fullWidth
                />
            </Grid>
            <Grid size={6}>
                <Select
                    id="milk"
                    label="Milk"
                    value={milk || "N/A"}
                    onChange={(e) =>
                        setMilk(e.target.value !== "N/A" ? e.target.value : "")
                    }
                    fullWidth
                >
                    {milkOptions.map((option) => (
                        <MenuItem value={option || "N/A"}>
                            {kanayaText(option || "N/A")}
                        </MenuItem>
                    ))}
                </Select>
            </Grid>
            <Grid size={6}>
                <Select
                    id="temp"
                    label="Temp"
                    value={temp}
                    onChange={(e) => setTemp(e.target.value)}
                    fullWidth
                >
                    {tempOptions.map((option) => (
                        <MenuItem value={option}>{kanayaText(option)}</MenuItem>
                    ))}
                </Select>
            </Grid>
            <Grid size={6}>
                <Autocomplete
                    disablePortal
                    filterOptions={(x) => x}
                    options={namesOnly}
                    onChange={(_event, newValue) => {
                        if (newValue !== null) {
                            let loc = locationOptions.find(
                                (loc) => loc.name === newValue,
                            );
                            setLocation(loc ?? null);
                        } else {
                            setLocation(null);
                        }
                    }}
                    renderInput={(params) => (
                        <TextField
                            {...params}
                            label="Location"
                            value={locationName}
                            onChange={(e) => setLocationName(e.target.value)}
                            error={showErrors && errors.location.enabled}
                            helperText={
                                showErrors &&
                                errors.location.enabled &&
                                errors.location.message
                            }
                        />
                    )}
                />
                {location && (
                    <Typography variant="caption">{`${location.address}`}</Typography>
                )}
            </Grid>
            <Grid
                size={6}
                sx={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                }}
            >
                <Typography variant="body1">Rating</Typography>
                <Rating
                    name="rating"
                    precision={0.5}
                    value={rating}
                    onChange={(_, value) => setRating(value ?? 0)}
                    size="large"
                />
            </Grid>
            <Grid size={12}>
                <Stack
                    spacing={2}
                    sx={{ justifyContent: "center", alignItems: "center" }}
                >
                    {imagePreview && (
                        <img
                            width={128}
                            height={128}
                            src={imagePreview}
                            style={{ outline: "6px ridge gray" }}
                        />
                    )}
                    {showErrors && errors.picture.enabled && (
                        <Typography variant="body1" color="error">
                            A photo must be uploaded.
                        </Typography>
                    )}
                    <Button
                        component="label"
                        role={undefined}
                        variant="contained"
                        tabIndex={-1}
                        startIcon={<PhotoIcon />}
                    >
                        Upload photo
                        <VisuallyHiddenInput
                            type="file"
                            accept="image/*"
                            onChange={handleImageUpload}
                        />
                    </Button>
                </Stack>
            </Grid>
            <Grid size={12}>
                <TextField
                    label="Description"
                    fullWidth
                    multiline
                    variant="filled"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    error={showErrors && errors.description.enabled}
                    helperText={
                        showErrors &&
                        errors.description.enabled &&
                        errors.description.message
                    }
                />
            </Grid>
        </Grid>
    );
}

export default ReviewConstructor;
