import {
    Map as MapComponent,
    MapMarker,
    MarkerContent,
    MarkerPopup,
    MarkerTooltip,
} from "@/components/ui/map";
import { categories, randomUUID } from "./utils";
import { ExternalLink } from "lucide-react";
import { CATEGORY, CategoryPlace } from "./types";

export interface MapInterface {
    locations: CategoryPlace[];
}

export const Marker = ({ category }: { category: CATEGORY }) => {
    const resolveColor = (category: CATEGORY): string => {
        const definition = categories.find((def) => def.category === category);

        if (definition && definition?.color) return definition.color;

        return "blue-700";
    };
    return (
        <MarkerContent>
            <div
                className={`size-4 rounded-full bg-${resolveColor(category)} border-2 border-white shadow-lg hover:scale-110 transition-transform`}
            />
        </MarkerContent>
    );
};

export const Map = ({ locations }: MapInterface) => {
    const mapLocations = locations.map((location) => ({
        ...location,
        uuid: randomUUID(),
    }));

    return (
        <MapComponent center={[16.8819053, 48.7587042]} zoom={12}>
            {mapLocations.map((location) => (
                <MapMarker
                    key={location.uuid}
                    longitude={location.lng}
                    latitude={location.lat}
                >
                    <Marker category={location.category} />
                    <MarkerTooltip>{location.name}</MarkerTooltip>
                    <MarkerPopup>
                        <div className="space-y-1">
                            <p className="font-medium text-foreground">
                                {location.name}
                            </p>
                            <p className="text-xs text-muted-foreground">
                                {location.lat.toFixed(4)},{" "}
                                {location.lng.toFixed(4)}
                            </p>
                            {location?.url && (
                                <a
                                    className="text-xs text-muted-foreground"
                                    href={location.url}
                                    target="_blank"
                                >
                                    <ExternalLink className="text-xs" />
                                </a>
                            )}
                        </div>
                    </MarkerPopup>
                </MapMarker>
            ))}
        </MapComponent>
    );
};
