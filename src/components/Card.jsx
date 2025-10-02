import { FaRegFileAlt } from "react-icons/fa";
import { FiDownload } from "react-icons/fi";
import { IoClose } from "react-icons/io5";
import { motion } from "motion/react"



export const Card = ({ data ,reference}) => {
    return (
        <motion.div drag dragConstraints={reference}  whileDrag={{scale: 0.6}} dragElastic={1.1}  className='relative w-53 h-73 rounded-[45px] bg-zinc-200/90 text-black py-10 px-8 overflow-hidden flex-shrink-0'>
            <FaRegFileAlt />
            <p className='text-sm mt-5 font-bold leading-tight'>{data.desc}</p>
            <div className='footer absolute bottom-0  w-full left-0'>
                <div className="flex items-center justify-between mb-3 py-3 px-8 ">
                    <h5>{data.filesize}</h5>
                    <span className="w-7 h-7 bg-zinc-700 rounded-full flex items-center justify-center">
                        {data.close ? <IoClose size="0.8em" color="#fff" /> : <FiDownload size="0.8em" color="#fff" />}

                    </span>
                </div>
                {
                    data.tag.isOpen && <div className={`tag w-full py-4  bg-${data.tag.tagColor}-500 flex items-center justify-center`}>
                        <h3 className="text-sm font-semibold">{data.tag.tagTitle}</h3>
                    </div>
                }

            </div>
        </motion.div>
    )
}

