import cartModel from "../models/Cart.model.js";
import productModel from "../models/product.model.js";

export const addProduct = async (req, res) => {
    try {
        const { product, quantity,price } = req.body;

        if (!product) {
            return res.status(400).json({
                success: false,
                message: "Product is required to add an item to the cart.",
            });
        }

        if (!quantity || quantity < 1) {
            return res.status(400).json({
                success: false,
                message: "Quantity is required and must be greater than zero.",
            });
        }

        if (!price) {
            return res.status(400).json({
                success: false,
                message: "Price is required to add an item to the cart.",
            });
        }

        let cart = await cartModel.findOne({
            user: req.user._id,
        });

        // Create cart if it doesn't exist
        if (!cart) {
            cart = await cartModel.create({
                user: req.user._id,
                items: [
                    {
                        product,
                        quantity,
                        price
                    },
                ],
            });

            return res.status(201).json({
                success: true,
                message: "Product successfully added to cart.",
                cart,
            });
        }

        // Check if product already exists in cart
        const existingItem = cart.items.find(
            (item) => item.product.toString() === product
        );

        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            cart.items.push({
                product,
                quantity,
                price
            });
        }

        await cart.save();

        res.status(200).json({
            success: true,
            message: "Product successfully added to cart.",
            cart,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

export const getCartProducts = async function (req, res) {
    const cart = await cartModel.findOne({
        user: req.user._id,
    }).populate("items.product");

    res.status(200).json({
        message: "Cart product fetched successfully",
        cartProducts: cart.items,
    })
}

export const updateCartProduct = async (req, res) => {
  const { quantity } = req.body;
  const { productId } = req.params;

  if (!quantity || quantity < 1) {
    return res.status(400).json({
      message: "Quantity is required and must be greater than zero.",
    });
  }

  const cart = await cartModel.findOne({
    user: req.user._id,
  });

  const item = cart.items.find(
    (item) => item.product.toString() === productId
  );

  if (!item) {
    return res.status(404).json({
      message: "Product not found in cart.",
    });
  }

  item.quantity = quantity;

  await cart.save();
  await cart.populate("items.product");

  res.status(200).json({
    message: "Product quantity updated successfully.",
    cart,
  });
};

export const deleteCartProduct = async function (req, res) {
    let {productId}=req.params;
    
    let cart=await cartModel.findOne({
        user:req.user._id
    });

    let cartItems=cart.items.filter((item)=>item.product.toString()!=productId);
    cart.items=cartItems;
    await cart.save();

    res.status(200).json({
        message:"Product removed from cart successfully",
        udpatedCart:cart
    });
}


