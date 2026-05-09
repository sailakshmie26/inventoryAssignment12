import inventory from "../model/inventoryData.js";

export const getAllItems = (req, res) => {
  res.json(inventory);
};

export const createItem = (req, res) => {
  const { name, category, quantity, price } = req.body;
  if (!name || !category || !quantity || !price) {
    return res.json({
      error: "All fields are required!",
    });
  }

  const newItem = {
    id: inventory.length + 1,
    name,
    category,
    quantity,
    price,
  };

  inventory.push(newItem);
};

export const getSingleItem = (req, res) => {
  const id = parseInt(req.params.id);

  const item = inventory.find((i) => i.id === id);

  if (!item) {
    return res.json({
      message: "Item not found!",
    });
  }

  res.status(200).json(item);
};

export const updateItem = (req,res) => {
  const id = parseInt(req.params.id);

  const {name, category, quantity, price} = req.body

  const index = inventory.findIndex((item) => item.id === id);

  if(index === -1){
    return res.status(404).json({
      message:"Item not found!"
    })
  }

  inventory[index] = {
    id,
    name,
    category,
    quantity,
    price
  }

  res.json({
    message:"Item updated",
    item: inventory[index]
  })
}

export const deleteItem = (req,res) => {
  const id = parseInt(req.params.id);

  const index = inventory.findIndex((item) => item.id === id);

  if(index === -1){
    return res.status(404).json({
      message:"Item not found",
    })
  }
  inventory.splice(index,1)

  res.json({
    message:"Item deleted."
  })
}
