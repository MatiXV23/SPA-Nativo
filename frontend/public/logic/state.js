import { printNavBar } from "./elements/navbar.js"

export const CURRENT_PAGE = { page: 'hero' }

export function setCurrentPage(currentPage){
    CURRENT_PAGE.page = currentPage
    printNavBar()
}