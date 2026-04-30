
import { Flavor } from '../domain/model/flavor.entity';
import { FlavorResource, FlavorsResponse } from './flavors-response';

export class FlavorAssembler {

  static toEntityFromResource(resource: FlavorResource): Flavor {
    return {
      beanId: resource.beanId,
      flavorName: resource.flavorName,
      description: resource.description,
      ingredients: resource.ingredients,
      colorGroup: resource.colorGroup,
      backgroundColor: resource.backgroundColor,
      imageUrl: resource.imageUrl
    } as Flavor;
  }

  static toEntitiesFromResponse(response: FlavorsResponse): Flavor[] {
    return response.items.map(resource =>
      this.toEntityFromResource(resource)
    );
  }
}
