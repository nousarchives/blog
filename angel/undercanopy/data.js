// One entry per video in video/: what the log of that run reports.
// photos: photographs taken; seconds: simulated time of the route; seed: tree (and ground, on orchard ground);
// dropped: goals it set itself and did not reach.
window.UC_RUNS = {
    hexapod_touch_flat:    { photos: 36, seconds: 204, seed: 6101, valid: true },
    hexapod_touch_ridges:  { photos: 40, seconds: 246, seed: 6101, valid: true },
    hexapod_touch_orchard: { photos: 40, seconds: 240, seed: 6101, valid: true, dropped: 1 },
    steer_rover_flat:      { photos: 39, seconds: 117, seed: 6101, valid: false, failed: 'energy balance' },
    steer_rover_ridges:    { photos: 39, seconds: 123, seed: 6102, valid: true },
    steer_rover_orchard:   { photos: 38, seconds: 108, seed: 6101, valid: true },
    rover_flat:            { photos: 36, seconds: 117, seed: 6101, valid: true },
    rover_ridges:          { photos: 33, seconds: 169, seed: 6101, valid: true },
    rover_orchard:         { photos: 38, seconds: 159, seed: 6101, valid: true, dropped: 1 },
};
