package winterdust.fstt.gestionstations.repositories;

import winterdust.fstt.gestionstations.entities.Location;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface LocationRepository extends JpaRepository<Location, Long> {
}

