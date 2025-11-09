package winterdust.fstt.gestionstations.controllers;

import winterdust.fstt.gestionstations.entities.Fuel;
import winterdust.fstt.gestionstations.services.FuelService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/fuels")
@CrossOrigin(origins = "http://localhost:4200")
public class FuelController {
    @Autowired
    private FuelService fuelService;

    @GetMapping
    public ResponseEntity<List<Fuel>> fetchAllFuels() {
        List<Fuel> fuels = fuelService.fetchAllFuels();
        return ResponseEntity.ok(fuels);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Fuel> fetchFuelById(@PathVariable Long id) {
        return fuelService.fetchFuelById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<Fuel> addFuel(@RequestBody Fuel fuel) {
        Fuel newFuel = fuelService.createFuel(fuel);
        return ResponseEntity.status(HttpStatus.CREATED).body(newFuel);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Fuel> updateFuel(@PathVariable Long id, @RequestBody Fuel fuel) {
        try {
            Fuel updatedFuel = fuelService.modifyFuel(id, fuel);
            return ResponseEntity.ok(updatedFuel);
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteFuel(@PathVariable Long id) {
        fuelService.removeFuel(id);
        return ResponseEntity.noContent().build();
    }
}

