<template>
    <v-container fluid v-resize="onResize">
        <v-row dense>
            <v-col cols="3">
                <v-card outlined class="overflow-y-80vh-container" :disabled="isRendering" :loading="isRendering">
                    <v-card-text class="pa-1">
                        <v-row class="pt-1" dense>
                            <v-col md="12">
                                <BaseSelect :label="$t('company')" v-model="selectedCompany" :lstData="companyList" item-text="TEXT" item-value="PK" />
                            </v-col>
                        </v-row>
                        <v-row class="pt-1" dense>
                            <v-col md="10">
                                <BaseInput v-model="searchGroup" :label="$t('group')"  @keyPressEnter="onClick('searchGroup')" />
                            </v-col>
                            <v-col md="2" class="d-flex justify-end">
                                <BaseButton btn_type="icon" icon_type="search" @onclick="onClick('searchGroup')" :disabled="isRendering" />
                            </v-col>
                        </v-row>
    
                        <v-row dense>
                            <v-col md="12">
                                <v-slide-y-transition hide-on-leave>
                                    <v-skeleton-loader type="list-item@10" v-if="!menuList.length"></v-skeleton-loader>
                                    <v-treeview activatable dense hoverable return-object transition class="pointer" item-key="PK" item-text="GRP" item-children="childMenu" open-all :active.sync="active" :color="currentTheme" :items="menuList" @update:active="getSelectedMenu" v-else>
                                        <template v-slot:prepend="{ item, open }">
                                            <BaseIcon icon_size icon_color="none" :icon_type="open ? 'folder_open' : 'folder'" v-if="item.LEAF === 0" />
                                            <BaseIcon icon_size icon_color="none" icon_type="file" v-else />
                                        </template>
                                    </v-treeview>
                                </v-slide-y-transition>
                            </v-col>
                        </v-row>
                    </v-card-text>
                </v-card>
            </v-col>
            <v-col cols="9">
                <v-row>
                    <v-col md="12">
                        <v-row class="pt-1" dense>
                            <v-col cols="6" class="pl-2">
                                <BaseInput v-model="searchItem" :label="$t('item')" @keyPressEnter="onClick('searchItem')"/>
                            </v-col>
                            <!--  -->
                            <v-col md="6" class="d-flex justify-end">
                                <BaseButton icon_type="search" @onclick="onClick('searchItem')" :disabled="isRendering" />
                            </v-col>
                        </v-row>
                        <v-row class="pt-1" dense>
                            <v-col cols="12">
                                <BaseGridView ref="grdData" sel_procedure="AC_SEL_6010100_2" selectionmode="singlerow" :height="limitHeight" :multiselect="true" :max_height="700" :filter_paras="[
                                            this.selectedType,
                                            this.searchItem,
                                            this.grpPK
                                        ]" :header="headerDataList" @cellClick="onCellClickItem" />
                            </v-col>
                        </v-row>
    
                        <!--  -->
                        <v-row dense>
                            <v-col md="6" class="pl-2">
                                <BaseInput v-model="txtInvItem" :label="$t('item_invoice')" @keyPressEnter="onClick('SEARCH_IV')"/>
                            </v-col>
                            <v-col md="2"></v-col>
                            <v-col md="4" class="d-flex justify-end">
                                <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isRendering" @onclick="onClick('SEARCH_IV')" />
                                <BaseButton icon_type="new" :btn_text="$t('new')" :disabled="isRendering" @onclick="onClick('NEW_IV')" />
                                <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="isRendering" @onclick="onClick('SAVE_IV')" />
                                <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isRendering" @onclick="onClick('DELETE_IV')" />
                            </v-col>
                        </v-row>
                        <v-row dense>
                            <v-col>
                                <BaseGridView ref="grdDetail" :labelInfo="grdLabelInfo" :header="grdHeader" sel_procedure="AC_SEL_6010100_01_NC" upd_procedure="AC_UPD_6010100_02" :height="limitHeightmin" :headertype="1" :filter_paras="grdSSelParam" :update_paras="grdSUpdParam" selectionmode="multiplecells" />
                            </v-col>
                        </v-row>
    
                    </v-col>
                </v-row>
            </v-col>
        </v-row>
    
        <v-dialog id="item_invoice" :max-width="1300" v-model="dlgItemInvoice" v-resize="onResize" eager  >
            <v-card>
                <v-card-title class="headline primary-gradient white--text py-2">
                    <span>{{ $t("item_invoice") }}</span>
                    <v-spacer></v-spacer>
                    <v-icon dark @click="dlgItemInvoice = false">mdi-close-thick</v-icon>
                </v-card-title>
                <FRM6010090 ref="FRM6010090" :btnSelect="dlgItemInvoice" @callBackData="SelectDataInv" :labelInfo="grdLabelInfo"  selectionmode="checkbox" />
                <!-- :itemInfo="selItemLG.ITEM_NAME" -->
            </v-card>
    
        </v-dialog>
    </v-container>
    </template>
    
    <script>
    import listToTree from "list-to-tree-lite";
    export default {
        layout: "default",
        middleware: "user",
        components: {
            FRM6010090: () => import("@/pages/60/10/6010090"),
        },
    
        data: () => ({
    
            companyList: [],
            selectedCompany: null,
            searchGroup: "",
            active: [],
            menuList: [],
    
            grpPK: "",
            selectedType: "1",
            searchItem: "",
            selectedMenu: {},
            isRendering: false,
    
            parentHeight: 0,
            childrenHeight: 0,
    
            dlgItemInvoice: false,
            grdLabelInfo: {},
    
            selItemLG: {},
            txtInvItem: "",
        }),
    
        mounted() {
            this.onResize();
        },
    
        created() {
            this.getListCodes();
            this.initHeaderList();
    
        },
        computed: {
            grdSSelParam() {
                return [this.selItemLG.GRP_CD, this.selItemLG.ITEM_PK, this.txtInvItem, "", "", "", ""];
    
            },
            grdSUpdParam() {
                let l_updpara = ['PK', 'TLG_IT_ITEM_PK', 'LOG_ITEM_CODE', 'LOG_ITEM_NAME', 'GRP_ID', 'LOG_UOM', 'TAC_ITEM_CLOUD_MPI_PK', 'INV_ITEM_CODE', 'INV_ITEM_NAME', 'INV_UOM', 'FACTOR', 'GW_REMARK', 'USE_YN']
                return l_updpara;
            },
            grdHeader() {
                return [{
                        dataField: "INV_ITEM_CODE",
                        caption: this.$t("item_code"),
                        width: 150
                    },
                    {
                        dataField: "INV_ITEM_NAME",
                        caption: this.$t("item_name"),
                        width: 400
                    },
                    {
                        dataField: "INV_UOM",
                        caption: this.$t("unit"),
                        width: 100
                    },
                    {
                        dataField: "FACTOR",
                        caption: this.$t("factor"),
                        width: 150,
                        cellclassname: this.cellClassName,
                        allowEditing:true 
                    },
                    {
                        dataField: "USE_YN",
                        caption: this.$t("use_yn"),
                        dataType: "checkbox",
                        alignment: "center",
                        cellclassname: this.cellClassName,
                        allowEditing:true 
                    },
                    // {
                    //     dataField: "MAP_YN",
                    //     caption: this.$t("match_yn"),
                    //     allowEditing: false,
                    //     dataType: "checkbox",
                    //     alignment: "center",
    
                    // },
                    // {
                    //     dataField: "BUYER_TAXCODE",
                    //     caption: this.$t("taxcode"),
                    //     width: 200
                    // },
                    // {
                    //     dataField: "BUYER_NAME",
                    //     caption: this.$t("partner_name"),
                    //     width: 400
                    // },
                    {
                        dataField: "GW_REMARK",
                        caption: this.$t("remark"),
                        width: 400,
                        allowEditing:true 
                    },
                ];
            },
            user() {
                return this.$store.getters["auth/user"];
            },
            limitHeight() {
                return this.windowHeight * 0.25;
            },
            limitHeightmin() {
                return this.windowHeight * 0.45;
            }
        },
    
        watch: {
            selectedCompany(value) {
                if (value) {
                    this.getMenuList();
                }
            },
            selectedType(value) {
                this.initHeaderList();
                this.onClick('searchItem');
            },
    
        },
        methods: {
            async getListCodes() {
                const dso_company_list = {
                    type: 'list',
                    selpro: 'SYS_SEL_LIST_COMPANY',
                    para: [this.user.PK]
                }
                this.companyList = await this._dsoCall(dso_company_list, 'select', false)
                this.selectedCompany = this.companyList[0].PK
            },
            async getMenuList() {
                try {
                    this.isRendering = true
                    let {
                        data,
                        success,
                        message
                    } = await this.$axios.$post("dso/callproc", {
                        proc: "AC_SEL_6010100_1",
                        para: [this.selectedCompany, this.searchGroup]
                    })
                    if (data) {
                        const filteredMenu = listToTree(data, {
                            idKey: 'PK',
                            parentKey: 'P_PK',
                            childrenKey: 'childMenu'
                        })
                        this.menuList = [...filteredMenu]
                        //console.log(filteredMenu);
                    } else {
                        this.menuList = []
                        this.showNotification('danger', this.$t('error_occurs'), message)
                    }
                } catch (e) {
                    this.showNotification('danger', this.$t('error_occurs'), e.message)
                } finally {
                    this.isRendering = false
                }
            },
            getSelectedMenu() {
                if (!this.active.length) {
                    this.selectedMenu = ''
                } else {
                    this.selectedMenu = {
                        ...this.active[0]
                    };
                    this.grpPK = this.selectedMenu.PK;
                    this.onClick("searchItem");
                }
            },
    
            SelectDataInv(datas) {
                console.log("data", datas);
                let rowdata = {
                    _rowStatus: "i",
                    PK: '',
                    TLG_IT_ITEM_PK: this.selItemLG.ITEM_PK,
                    LOG_ITEM_CODE: this.selItemLG.ITEM_CODE,
                    LOG_ITEM_NAME: this.selItemLG.ITEM_NAME,
                    GRP_ID: this.selItemLG.GRP_CD,
                    LOG_UOM: this.selItemLG.UOM,
    
                    TAC_ITEM_CLOUD_MPI_PK: "",
                    INV_ITEM_CODE: "",
                    INV_ITEM_NAME: "",
                    INV_UOM: "",
                    FACTOR: "",
                    GW_REMARK: "",
                    USE_YN: "Y"
                }
            
                datas.forEach(e => {
    
                    rowdata.TAC_ITEM_CLOUD_MPI_PK = e.PK;
                    rowdata.INV_ITEM_CODE = e.ITEM_CODE;
                    rowdata.INV_ITEM_NAME = e.ITEM_NAME;
                    rowdata.INV_UOM = e.UOM;
                    rowdata.FACTOR = "";
                    rowdata.GW_REMARK = ""; 
                    rowdata.USE_YN = 'Y'
    
                    this.$refs.grdDetail.onAdd(rowdata);
                }); 
                this.dlgItemInvoice = false;
            },
            onCellClickItem({
                rowType,
                data
            }) {
                this.selItemLG = {};
                if (rowType === "data") {
                    this.selItemLG = data;
                    let grdLabel = this.$t("group") + ": " + data.GRP_CD +" " +  data.GRP_NM + " --- "  + this.$t("item") + ": " + data.ITEM_CODE + " - " + data.ITEM_NAME + " - " +  data.UOM;
    
                    let _grdDLabelInfo = {
                        Color: "blue",
                        Class: "text-body-2",
                        Label: grdLabel
                    };
                    this.grdLabelInfo = _grdDLabelInfo;
                    this.$refs.grdDetail.loadData();
                } else {
                    this.grdLabelInfo = {
                        Color: "",
                        Class: "",
                        Label: ""
                    };
                }
            },
            async onClick(obj) {
                switch (obj) {
                    case "searchGroup":
                        this.getMenuList();
                        break;
                    case "searchItem":
                        this.$refs.grdData.loadData();
                        this.grdLabelInfo = {};
                        this.selItemLG = {};
                        this.$refs.grdDetail.loadData();
                        break;
                    case "NEW_IV":
                        if (this.$refs.grdData.getSelectedRows().length) { 
                            this.dlgItemInvoice = true;
                        } else {
                            this.showNotification('danger', this.$t("can_not_add_new"), this.$t("please_choose_item !!!"));
                        }
                        break;
                    case "SEARCH_IV":
                        this.$refs.grdDetail.loadData();
                        break;
                    case "SAVE_IV":
                        this.$refs.grdDetail.saveData();
                        break;
                    case "DELETE_IV":
                        this.$refs.grdDetail.onSetMarkedDelete(true);
                        this.$refs.grdDetail.saveData();
                        break;
                }
            },
            async initHeaderList() {
                this.headerDataList = [{
                        dataField: 'ITEM_CODE',
                        caption: this.$t('item_code'),
                        width: 150
                    },
                    {
                        dataField: 'ITEM_NAME',
                        caption: this.$t('item_name_en'),
                        width: 400
                    },
                    {
                        dataField: 'ITEM_LNAME',
                        caption: this.$t('item_name_vn'),
                        width: 250
                    },
                    {
                        dataField: 'ITEM_FNAME',
                        caption: this.$t('item_name_kr'),
                        width: 250
                    },
                    {
                        dataField: 'UOM',
                        caption: this.$t('uom'),
                    },
                ];
            }
        }
    }
    </script>
    