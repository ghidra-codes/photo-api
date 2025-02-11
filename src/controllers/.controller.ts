/**
 * Resource Controller
 */
import Debug from "debug";
import { Request, Response } from "express";
import { handlePrismaError } from "../exceptions/prisma";
import prisma from "../prisma";

// Create a new debug instance
const debug = Debug("api-uppgift-1-ghidra-codes:current_file_name_here");

/**
 * Get all resources
 */
export const index = async (req: Request, res: Response) => {};

/**
 * Get a single resource
 */
export const show = async (req: Request, res: Response) => {};

/**
 * Create a resource
 */
export const store = async (req: Request, res: Response) => {};

/**
 * Update a resource
 */
export const update = async (req: Request, res: Response) => {};

/**
 * Delete a resource
 */
export const destroy = async (req: Request, res: Response) => {};
