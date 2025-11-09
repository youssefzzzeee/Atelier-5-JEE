package winterdust.fstt.gestionstations.repositories;

import winterdust.fstt.gestionstations.entities.PriceRecord;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.Date;
import java.util.List;

@Repository
public interface PriceRecordRepository extends JpaRepository<PriceRecord, Long> {
    @Query("SELECT p FROM PriceRecord p WHERE p.location.locationId = :locationId")
    List<PriceRecord> findByLocationLocationId(@Param("locationId") Long locationId);
    
    @Query("SELECT p FROM PriceRecord p WHERE p.fuel.fuelId = :fuelId")
    List<PriceRecord> findByFuelFuelId(@Param("fuelId") Long fuelId);
    
    @Query("SELECT p FROM PriceRecord p WHERE p.location.locationId = :locationId AND p.fuel.fuelId = :fuelId ORDER BY p.recordDate DESC")
    List<PriceRecord> findByLocationIdAndFuelId(@Param("locationId") Long locationId, @Param("fuelId") Long fuelId);
    
    @Query("SELECT p FROM PriceRecord p WHERE p.location.locationId = :locationId AND p.recordDate = :recordDate")
    List<PriceRecord> findByLocationIdAndDate(@Param("locationId") Long locationId, @Param("recordDate") Date recordDate);
}

