<!--===[B][template]============================================================ [B][template] =========================================================[B][template]===-->
<template>
<v-container fluid class="pa-0" v-resize="onResize">
    <!--===[B][layout]===-->
    <v-row no-gutters>
        <!--right panel-->
        <v-col class="pa-1" cols="12">
            <v-row no-gutters>
                <v-col cols="12">
                    <v-card>
                        <v-row dense class="pa-2">
                            <v-spacer></v-spacer>
                            <div class="d-flex">
                                <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onClick('SEARCH')" :disabled="isProcessing" />
                                <BaseButton icon_type="popup" :btn_text="$t('addnew')" @onclick="onClick('ADD')" :disabled="isProcessing" />
                                <BaseButton icon_type="save" :btn_text="$t('save')" @onclick="onClick('SAVE')" :disabled="isProcessing" />
                                <BaseButton icon_type="delete" :btn_text="$t('delete')" @onclick="onClick('DELETE')" :disabled="isProcessing" />
                                <BaseButton icon_type="confirm" :btn_text="$t('confirm')" @onclick="onClick('grdProdConfirm','CONFIRM')" :disabled="isProcessing" />
                                <BaseButton icon_type="cancel" :btn_text="$t('cancel')" @onclick="onClick('grdProdCancel','CANCEL')" :disabled="isProcessing" />
                            </div>
                        </v-row>
                        <v-row dense class="pl-5 pt-2 pr-2">
                            <v-col cols="2">
                                <BaseSelect :label="$t('company')" v-model="selCompany" :lstData="cboCompany" item-text="TEXT" item-value="PK" />
                            </v-col>
                            <v-col cols="2">
                                <BaseSelect :label="$t('biz_center')" v-model="selBizPlace" :lstData="cboBizPlace" item-text="TEXT" item-value="PK" />
                            </v-col>
                            <v-col cols="1">
                                <BaseDatePicker start :label="$t('from')" v-model="dtFrom" />
                            </v-col>
                            <v-col cols="1">
                                <BaseDatePicker default :label="$t('to')" v-model="dtTo" />
                            </v-col>
                            <v-col cols="2">
                                <BaseInput :label="$t('packing_wi')" v-model="txtPackingWi" />
                            </v-col>
                            <v-col cols="2">
                                <BaseInput :label="$t('packing_container')" v-model="txtPackingContainer" />
                            </v-col>
                            <v-col cols="2">
                                <BaseInput :label="$t('deli_lot')" v-model="txtDeliLot" />
                            </v-col>
                        </v-row>
                        <v-row dense class="pl-5 pt-2 pr-2">
                            <v-col cols="2">
                                <BaseSelect :label="$t('in_wh')" v-model="selWhIn" :lstData="cboWhIn" item-text="NAME" item-value="CODE" :text_all="$t('all')" />
                            </v-col>
                            <v-col cols="2">
                                <BaseSelect :label="$t('out_wh')" v-model="selWhOut" :lstData="cboWhOut" item-text="NAME" item-value="CODE" :text_all="$t('all')" />
                            </v-col>
                            <v-col cols="2">
                                <BaseInput :label="$t('lot_no')" v-model="txtLotNo" />
                            </v-col>
                            <v-col cols="2">
                                <BaseInput :label="$t('item')" v-model="txtItem" />
                            </v-col>
                        </v-row>
                    </v-card>
                </v-col>
            </v-row>
            <v-row dense>
                <v-col cols="12" class="pt-2">
                    <DataGridView ref="grdData" @onSelectionChanged="onChangeGrid" :select_mode="'Multiple'" :editable="true" :filterRow="false" @cellDblClick="onCellDblClickGrd" :max_height="grdInitHeight" :header="grdHeader" :sel_procedure="grdProcSel" :filter_paras="grdSelParas" :upd_procedure="grdProcUpd" :update_paras="grdUpdParas" />
                </v-col>
            </v-row>
        </v-col>
    </v-row>
    <v-dialog max-width="1600" v-model="dlgProResult" persistent>
        <v-card light :width="1600">
            <v-card-title class="headline primary-gradient white--text py-1 px-1">
                <span>{{ $t("production_wi_result") }}</span>
                <v-spacer></v-spacer>
                <BaseButton :icon_color="'white'" btn_type="icon" icon_type="close_dialog" mdi-icon="mdi-close-thick" :btn_text="$t('close')" @onclick="onClick('CLOSE')" />
            </v-card-title>
            <v-card-text>
                <v-row no-gutters class="pa-2">
                    <v-spacer></v-spacer>
                    <div class="d-flex">
                        <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onClick('POP')" :disabled="isProcessing" />
                        <BaseButton icon_type="select" :btn_text="$t('select')" @onclick="onClick('GET')" :disabled="isProcessing" />
                    </div>
                </v-row>
                <v-row dense class="pl-2 pt-1 pr-2">
                    <v-col cols="3">
                        <BaseSelect :label="$t('item_group')" v-model="selItemGroup" :lstData="cboItemGroup" item-text="CODEDESC" item-value="CODEKEY" />
                    </v-col>
                    <v-col cols="3">
                        <BaseInput :label="$t('item')" v-model="txtItemInfo" />
                    </v-col>
                    <v-col cols="3">
                        <BaseInput :label="$t('wi_no')" v-model="txtProdWiNo" />
                    </v-col>
                    <v-col cols="3">
                        <BaseInput :label="$t('lot_no')" v-model="txtProdLotNo" />
                    </v-col>
                </v-row>
                <v-row no-gutters>
                    <v-col cols="12" class="pt-2">
                        <DataGridView ref="grdD2Data" :editable="false" :select_mode="'Multiple'" :filterRow="false" :max_height="grdInitHeight/2" :header="grdInitD2Header" :sel_procedure="grdProcD2Sel" :filter_paras="grdSelD2Paras" />
                    </v-col>
                </v-row>
            </v-card-text>
        </v-card>
    </v-dialog>
    <v-dialog max-width="1000" v-model="dlgPO" persistent>
        <v-card light :width="1000">
            <v-card-title class="headline primary-gradient white--text py-1 px-1">
                <span>{{ $t("po_item_production") }}</span>
                <v-spacer></v-spacer>
                <BaseButton :icon_color="'white'" btn_type="icon" icon_type="close_dialog" mdi-icon="mdi-close-thick" :btn_text="$t('close')" @onclick="onClick('CLOSE1')" />
            </v-card-title>
            <v-card-text>
                <v-row no-gutters class="pa-2">
                    <v-spacer></v-spacer>
                    <div class="d-flex">
                        <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onClick('POP1')" :disabled="isProcessing" />
                        <BaseButton icon_type="select" :btn_text="$t('select')" @onclick="onClick('GET1')" :disabled="isProcessing" />
                    </div>
                </v-row>
                <v-row dense class="pl-2 pt-1 pr-2">
                    <v-col cols="3">
                        <BaseInput :label="$t('order_no')" v-model="txtOrderNo" />
                    </v-col>
                    <v-col cols="3">
                        <BaseInput :label="$t('deli_to')" v-model="txtDeliTo" />
                    </v-col>
                    <v-col cols="3">
                        <BaseDatePicker :label="$t('order_from')" v-model="dtOrderFrom" />
                    </v-col>
                    <v-col cols="3">
                        <BaseDatePicker :label="$t('order_to')" v-model="dtOrderTo" />
                    </v-col>
                </v-row>
                <v-row no-gutters>
                    <v-col cols="12">
                        <DataGridView ref="grdPo" :editable="false" :filterRow="false" :max_height="300" :header="grdHeaderPo" :sel_procedure="grdProcPoSel" :filter_paras="grdSelPOParas" />
                    </v-col>
                </v-row>
            </v-card-text>
        </v-card>
    </v-dialog>
    <v-dialog max-width="1000" v-model="dlgStockInLot" persistent>
        <v-card light :width="1000">
            <v-card-title class="headline primary-gradient white--text py-1 px-1">
                <span>{{ $t("stock_out_mat") }}</span>
                <v-spacer></v-spacer>
                <BaseButton :icon_color="'white'" btn_type="icon" icon_type="close_dialog" mdi-icon="mdi-close-thick" :btn_text="$t('close')" @onclick="dlgStockInLot = false" />
            </v-card-title>
            <v-card-text>
                <v-row no-gutters class="pa-2">
                    <v-spacer></v-spacer>
                    <div class="d-flex">
                        <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onClick('SEARCH_LOT')" :disabled="isProcessing" />

                        <BaseButton icon_type="select" :btn_text="$t('select')" @onclick="onClick('SELECT_LOT')" :disabled="isProcessing" />
                    </div>
                </v-row>
                <v-row no-gutters>
                    <v-col cols="12">
                        <DataGridView ref="grdDetail" :editable="false" :filterRow="true" :max_height="300" :header="grdStockInItemMat" sel_procedure="LG_SEL_4070110_STOCK_MAT" :filter_paras="[txtItemPk]" />
                    </v-col>
                </v-row>
            </v-card-text>
        </v-card>
    </v-dialog>
    <!--===[E][layout]===-->
    <!--===[B][include component tag]===-->
    <!-- <confirm-dialog ref="dlgConfirm" @onConfirm="onrtnConfirm"></confirm-dialog> -->
    <!--===[E][include component tag]===-->
</v-container>
</template>

<!--===[E][template]============================================================ [E][template] =========================================================[E][template]===-->
<!--===[B][script]============================================================== [B][script] ===========================================================[B][script]===-->

<script>
/*===[B][import components address]==================*/
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
/*===[E][import components address]==================*/
export default {
    /*===[B][components]===================*/
    components: {
        ConfirmDialog,
    },
    /*===[B][data]=========================*/
    data: () =>
        ({
            actClick: '',
            actGrid: '',
            selCompany: "",
            cboCompany: [],
            selBizPlace: "",
            cboBizPlace: [],
            txtItem: "",
            txtLotNo: "",
            selWhOut: "",
            cboWhOut: [],
            selWhIn: "",
            cboWhIn: [],
            txtDeliLot: "",
            txtPackingContainer: "",
            txtPackingWi: "",
            dtFrom: "",
            dtTo: "",
            cboUom: [],
            cboWh: [],
            dlgProResult: false,
            selItemGroup: "",
            cboItemGroup: [],
            txtItemInfo: '',
            txtProdWiNo: "",
            txtProdWiNo: "",
            txtProdLotNo: "",
            dlgPO: false,
            txtOrderNo: "",
            txtDeliTo: "",
            dtOrderFrom: "",
            dtOrderTo: "",
            l_tlg_it_item_pk: 0,
            _pk: 0,
            selectedRowsData: [],
            dlgStockInLot: false,
            l_pk: null,
            txtItemPk: null
        }),
    /*===[B][created]======================*/
    async created() {
        this._getCompany();
        this.selCompany = this.user.TCO_COMPANY_PK;
        // console.clear();
    },
    /*===[B][watch]========================*/
    watch: {
        selCompany(val) {
            if (val) {
                this._getBizPlace();
            }
        },
    },
    /*===[B][computed]======================*/
    computed: {
        user() {
            return this.$store.getters["auth/user"]
        },
        grdInitHeight() {
            return this._calculateHeight(this.formContainerHeight, 80)
        },
        grdProcSel() {
            let _grdProcSel = "LG_SEL_4070110_01_NOCACHE";
            return _grdProcSel;
        },
        grdSelParas() {
            let _grdSelParas = [this.selCompany, this.selBizPlace, this.dtFrom, this.dtTo, this.txtPackingWi, this.txtPackingContainer, this.txtDeliLot, this.txtLotNo, this.txtItem, this.selWhIn, this.selWhOut];
            return _grdSelParas;
        },
        grdProcUpd() {
            let _grdProcUpd = "LG_UPD_4070110_02";
            return _grdProcUpd;
        },
        grdUpdParas() {
            let _grdUpdParas = ['PK', 'TLG_WI_PLAN_PK', 'TLG_PRO_DAILY_INPUT_PK', 'TLG_IT_ITEM_PK', 'TES_USER_PK', 'TLG_SA_SALEORDER_D_PK', 'PACKING_DT', 'PACKING_NO', 'PACKING_QTY', 'PACKING_UOM', 'PACKING_CONTAINER', 'PACKING_CONTAINER_COLOR', 'ORDER_NO', 'LOT_NO', 'DELI_LOT', 'TANK', 'TLG_IN_WAREHOUSE_PK_IN', 'TLG_IN_WAREHOUSE_PK_OUT', 'TCO_BUSPARTNER_PK', 'CUSTOMER_NM', 'REMARK', 'PACKING_FROM', 'PACKING_TO', 'USER_NM',
                'CRT_DT','MAT_UOM','TLG_IT_ITEM_PK_MAT','TLG_ST_INCOME_D_PK','CONV_QTY','TLG_IN_WAREHOUSE_PK_MAT'
            ];
            return _grdUpdParas;
        },
        grdHeader() {
            let _grdHeader = [{
                dataField: "NUM",
                caption: this.$t('no'),
                dataType: "number",
                allowEditing: false,
                width: "auto",
                // fixed: true
            }, {
                dataField: "PROD_INCOME_YN",
                caption: this.$t('confirm_yn'),
                // dataType: "number",
                allowEditing: false,
                width: "auto",
                // fixed: true
            }, {
                dataField: "PACKING_NO",
                caption: this.$t('packing_no'),
                // dataType: "number",
                allowEditing: false,
                width: "auto",
                fixed: true
            }, {
                dataField: "PACKING_DT",
                caption: this.$t('packing_dt'),
                // dataType: "number",
                allowEditing: false,
                width: "auto",
                // fixed: true
            }, {
                dataField: "ORDER_NO",
                caption: this.$t('order_no'),
                // dataType: "number",
                allowEditing: false,
                width: "auto",
                // fixed: true
            }, {
                dataField: "CUSTOMER_NM",
                caption: this.$t('customer_nm'),
                // dataType: "number",
                allowEditing: false,
                width: "auto",
                // fixed: true
            }, {
                dataField: "ITEM",
                caption: this.$t('item'),
                // dataType: "number",
                allowEditing: false,
                width: "auto",
                // fixed: true
            }, {
                dataField: "WI_NO",
                caption: this.$t('wi_no'),
                // dataType: "number",
                allowEditing: false,
                width: "auto",
                // fixed: true
            }, {
                dataField: "LOT_NO",
                caption: this.$t('lot_no'),
                // dataType: "number",
                allowEditing: false,
                width: "auto",
                // fixed: true
            }, {
                dataField: "DELI_LOT",
                caption: this.$t('deli_lot'),
                // dataType: "number",
                allowEditing: true,
                width: "auto",
                // fixed: true
            }, {
                dataField: "PACKING_CONTAINER",
                caption: this.$t('packing_container'),
                // dataType: "number",
                allowEditing: false,
                width: "auto",
                // fixed: true
            }, {
                dataField: "MAT_UOM",
                caption: this.$t('mat_uom'),
                // dataType: "number",
                allowEditing: false,
                width: "auto",
                // fixed: true
            }, {
                dataField: "TANK",
                caption: this.$t('tank'),
                // dataType: "number",
                allowEditing: true,
                summaryType: "sum",
                width: "auto",
                // fixed: true
            }, {
                dataField: "PACKING_CONTAINER_COLOR",
                caption: this.$t('packing_container_color'),
                // dataType: "number",
                allowEditing: true,
                width: "auto",
                // fixed: true
            }, {
                dataField: "PACKING_QTY",
                caption: this.$t('packing_qty'),
                dataType: "number",
                allowEditing: true,
                summaryType: "sum",
                width: "auto",
                // fixed: true
            }, {
                dataField: "CONV_QTY",
                caption: this.$t('convert_qty'),
                dataType: "number",
                allowEditing: true,
                width: "auto",
                // fixed: true
            }, {
                dataField: "PACKING_UOM",
                caption: this.$t('packing_uom'),
                lookup: {
                    dataSource: this.cboUom,
                    displayExpr: 'NAME',
                    valueExpr: 'CODE'
                },
                allowEditing: true,
                width: "auto",
                // fixed: true
            }, {
                dataField: "PACKING_FROM",
                caption: this.$t('packing_from'),
                dataType: "date",
                allowEditing: true,
                width: "auto",
                // fixed: true
            }, {
                dataField: "PACKING_TO",
                caption: this.$t('packing_to'),
                dataType: "date",
                allowEditing: true,
                width: "auto",
                // fixed: true
            }, {
                dataField: "USER_NM",
                caption: this.$t('charger'),
                // dataType: "number",
                allowEditing: false,
                width: "auto",
                // fixed: true
            }, {
                dataField: "CRT_DT",
                caption: this.$t('process_by'),
                // dataType: "number",
                allowEditing: false,
                width: "auto",
                // fixed: true
            }, {
                dataField: "TLG_IN_WAREHOUSE_PK_MAT",
                caption: this.$t('warehouse_mat'),
                // dataType: "number",
                lookup: {
                    dataSource: this.cboWh,
                    displayExpr: 'NAME',
                    valueExpr: 'CODE'
                },
                allowEditing: true,
                width: "auto",
                // fixed: true
            }, {
                dataField: "TLG_IN_WAREHOUSE_PK_IN",
                caption: this.$t('warehouse_in'),
                // dataType: "number",
                lookup: {
                    dataSource: this.cboWh,
                    displayExpr: 'NAME',
                    valueExpr: 'CODE'
                },
                allowEditing: true,
                width: "auto",
                // fixed: true
            }, {
                dataField: "TLG_IN_WAREHOUSE_PK_OUT",
                caption: this.$t('warehouse_out'),
                // dataType: "number",
                lookup: {
                    dataSource: this.cboWh,
                    displayExpr: 'NAME',
                    valueExpr: 'CODE'
                },
                allowEditing: true,
                width: "auto",
                // fixed: true
            }];
            return _grdHeader;
        },
        grdHeaderPo() {
            let _grdHeaderPo = [{
                    dataField: "PO_NO",
                    caption: this.$t('po_no'),
                    dataType: "string",
                    allowEditing: false,
                    width: "120"
                }, {
                    dataField: "ORDER_DT",
                    caption: this.$t('order_dt'),
                    dataType: "date",
                    editable: false,
                    width: "120"
                }, {
                    dataField: "PARTNER_NAME",
                    caption: this.$t('partner_name'),
                    dataType: "string",
                    editable: false,
                    width: "120"
                }, {
                    dataField: "ITEM_CODE",
                    caption: this.$t('item_code'),
                    dataType: "string",
                    editable: false,
                    width: "120"
                }, {
                    dataField: "ITEM_NAME",
                    caption: this.$t('item_name'),
                    dataType: "string",
                    editable: false,
                    width: "120"
                }, {
                    dataField: "ORD_QTY",
                    caption: this.$t('ord_qty'),
                    dataType: "string",
                    editable: false,
                    
                    width: "120"
                }, {
                    dataField: "BLA",
                    caption: this.$t('wi_qty'),
                    dataType: "string",
                    editable: false,
                    width: "120"
                },
                {
                    dataField: "WI_NO",
                    caption: this.$t('wi_no'),
                    editable: false,
                    width: "120"
                },
            ];
            return _grdHeaderPo;
        },
        // PO_NO ORDER_DT TCO_BUSPARTNER_PK PARTNER_NAME ITEM_CODE ITEM_NAME ORD_QTY TLG_SA_SALEORDER_D_PK TLG_IT_ITEM_PK WI_NO
        grdProcPoSel() {
            const _grdProcPoSel = 'LG_SEL_4070110_PO_NOCACHE';
            return _grdProcPoSel;
        },
        grdSelPOParas() {
            const _grdSelPOParas = [this.txtOrderNo, this.txtDeliTo, this.dtOrderFrom, this.dtOrderTo, this.l_tlg_it_item_pk];
            return _grdSelPOParas;
        },
        grdProcD2Sel() {
            const _grdProcD2Sel = 'LG_SEL_4070110_PROD_RESULT_01';
            return _grdProcD2Sel;
        },
        grdSelD2Paras() {
            const _grdSelD2Paras = [this.selItemGroup, this.txtItemInfo, this.txtProdWiNo, this.txtProdLotNo];
            return _grdSelD2Paras;
        },
        grdInitD2Header() {
            let _grdInitD2Header = [{
                    dataField: "ITEM_CODE",
                    caption: this.$t('item_code'),
                    dataType: "string",
                    editable: false,
                    width: "120"
                },
                {
                    dataField: "ITEM_NAME",
                    caption: this.$t('item_name'),
                    dataType: "string",
                    editable: false,
                    width: "240"
                }, {
                    dataField: "WI_NO",
                    caption: this.$t('wi_no'),
                    dataType: "string",
                    editable: false,
                    width: "120",
                    fixed: true
                },
                {
                    dataField: "LOT_NO",
                    caption: this.$t('lot_no'),
                    dataType: "string",
                    editable: false,
                    width: "120",
                    fixed: true
                }, {
                    dataField: "WORK_DT",
                    caption: this.$t('work_date'),
                    dataType: "date",
                    editable: false,
                    width: "80"
                }, {
                    dataField: "WORK_SHIFT",
                    caption: this.$t('work_shift'),
                    width: "80",
                    editable: false,
                },
                {
                    dataField: "WP_NM",
                    caption: this.$t('wp_nm'),
                    dataType: "string",
                    editable: false,
                    width: "120"
                },
                {
                    dataField: "LINE_NM",
                    caption: this.$t('line_nm'),
                    width: "150",
                },
                {
                    dataField: "GOOD_QTY",
                    caption: this.$t('good_qty'),
                    dataType: "number",
                    formatFloat: "0",
                    editable: true,
                    width: "80"
                },
                {
                    dataField: "USE_QTY",
                    caption: this.$t('use_qty'),
                    dataType: "number",
                    formatFloat: "0",
                    editable: true,
                    width: "80"
                },
                {
                    dataField: "BAL_QTY",
                    caption: this.$t('bal_qty'),
                    dataType: "number",
                    formatFloat: "0",
                    editable: true,
                    width: "80"
                },
            ]
            return _grdInitD2Header;
        },
        grdStockInItemMat() {
            let _grdStockInItemMat = [{
                    dataField: 'SEQ',
                    caption: this.$t('seq'),
                    editable: false
                },
                {
                    dataField: 'REF_NO',
                    caption: this.$t('ref_no'),
                    editable: true
                },
                {
                    dataField: 'IN_ITEM_CODE',
                    caption: this.$t('in_item_code'),
                    editable: false
                },
                {
                    dataField: 'IN_ITEM_NAME',
                    caption: this.$t('in_item_name'),
                    editable: false
                },
                {
                    dataField: 'ITEM_BC',
                    caption: this.$t('item_bc'),
                    editable: false,
                    formatFloat: 0
                },
                {
                    dataField: 'REQ_QTY',
                    caption: this.$t('req_qty'),
                    allowEditing: true,
                    formatFloat: 2,
                },
                {
                    dataField: 'REQ_UOM',
                    caption: this.$t('uom'),
                    allowEditing: true,
                },
                {
                    dataField: 'IN_QTY',
                    caption: this.$t('in_qty'),
                    allowEditing: true,
                },
                {
                    dataField: 'IN_UOM',
                    caption: this.$t('uom'),
                    editable: false
                },
                {
                    dataField: 'REF_QTY',
                    caption: this.$t('ref_qty'),
                    allowEditing: true,
                    formatFloat: 0,
                },
                {
                    dataField: 'REF_UOM',
                    caption: this.$t('ref_uom'),
                    editable: false,
                },
                {
                    dataField: 'LOT_NO',
                    caption: this.$t('lot_no'),
                    allowEditing: true
                },
                {
                    dataField: 'PO_NO',
                    caption: this.$t('po_no'),
                    editable: false
                },
                {
                    dataField: 'LOC_NAME',
                    caption: this.$t('loc_name'),
                    editable: false
                }
            ];
            return _grdStockInItemMat;
        }
    },
    //      PK, TLG_WI_PLAN_PK, TLG_PRO_DAILY_INPUT_PK, TLG_IT_ITEM_PK, TES_USER_PK
    //    , TLG_SA_SALEORDER_D_PK, PACKING_DT, PACKING_NO, PACKING_QTY, PACKING_UOM, PACKING_CONTAINER
    //    , PACKING_CONTAINER_COLOR, ORDER_NO, LOT_NO, DELI_LOT, TANK, TLG_IN_WAREHOUSE_PK_IN
    //    , TLG_IN_WAREHOUSE_PK_OUT, TCO_BUSPARTNER_PK, '' CUSTOMER_NM, REMARK, PACKING_FROM, PACKING_TO, (SELECT MAX(Z.USER_NAME) FROM TES_USER Z WHERE Z.PK = A.TES_USER_PK) USER_NM,
    //      CRT_DT
    /*===[B][mounted]======================*/
    mounted() {},
    /*===[B][methods]======================*/
    methods: {
        async _getCompany() {
            const dso = {
                type: "list",
                selpro: "SYS_SEL_LIST_COMPANY",
                para: [this.user.PK]
            };
            const result = await this._dsoCall(dso, "select", false);
            if (result) {
                this.cboCompany = result;
            }
        },
        async _getBizPlace() {
            const dso = {
                type: "list",
                selpro: "SYS_SEL_BIZ_PLACE",
                para: [this.selCompany],
            };
            const result = await this._dsoCall(dso, "select", false);
            if (result) {
                this.cboBizPlace = result;
            }
            const dso1 = {
                type: "list",
                selpro: "SYS_SEL_LIST_WHTYPE_2",
                para: [this.user.PK],
            };
            const result1 = await await this._dsoCall(dso1, "select", false);
            if (result1) {
                this.cboWhIn = result1;
                this.cboWhOut = result1;
                this.cboWh = result1;
            }
            const result2 = await this._getUOM();
            if (result1) {
                this.cboUom = result2;
            }
            const dso2 = {
                type: 'list',
                selpro: 'LG_LST_FREEITEM_DIALOG',
                para: ["ITEMGRP", this.selCompany, this.user.PK, '']
            }
            this.cboItemGroup = await this._dsoCall(dso2, 'select', false);
            this.cboItemGroup.unshift({
                CODEKEY: "",
                CODEDESC: "All"
            });
            if (this.cboItemGroup.length > 0) {
                this.selItemGroup = this.cboItemGroup[0].CODEKEY;
            }
        },
        /*===[B][event click]==============*/
        async onClick(_action, _obj = "") {
            this.actClick = _action;
            switch (_action) {
                case 'SEARCH':
                    this.$refs.grdData.loadData();
                    break;
                case 'SAVE':
                    this.$refs.grdData.saveData();
                    break;
                case 'ADD':
                    this.dlgProResult = true;

                    break;
                case "CLOSE":
                    this.$refs.grdD2Data.setDataSource([]);
                    this.txtItemInfo = "";
                    this.txtProdWiNo = "";
                    this.txtProdLotNo = "";
                    setTimeout(() => {
                        this.dlgProResult = false;
                    }, 200);
                    break;
                case "CLOSE1":
                    this.$refs.grdPo.setDataSource([]);
                    this.txtOrderNo = "";
                    this.l_tlg_it_item_pk = 0;
                    this._pk = 0;
                    this.txtDeliTo = "";
                    setTimeout(() => {
                        this.dlgPO = false;
                    }, 200);
                    break;
                case 'DELETE':
                    this.$refs.grdData.deleteRows();
                    this.$refs.grdData.saveData();
                    break;
                case 'POP':
                    this.$refs.grdD2Data.loadData();
                    break;
                case 'POP1':
                    this.$refs.grdPo.loadData();
                    break;
                case 'GET1':
                    this.$refs.grdPo.getSelectRowsData().forEach(item => {
                        this.$refs.grdData.setCellValue('TCO_BUSPARTNER_PK', item.TCO_BUSPARTNER_PK, this._pk)
                        this.$refs.grdData.setCellValue('CUSTOMER_NM', item.PARTNER_NAME, this._pk)
                        this.$refs.grdData.setCellValue('TLG_SA_SALEORDER_D_PK', item.TLG_SA_SALEORDER_D_PK, this._pk)
                        this.$refs.grdData.setCellValue('ORDER_NO', item.PO_NO, this._pk)
                    });
                    this.onClick('CLOSE1');
                    break;
                case 'GET':

                    this.$refs.grdD2Data.getSelectRowsData().forEach(item => {
                        let _rowSoData = {
                            _rowstatus: 'i',
                            PK: 0,
                            TLG_WI_PLAN_PK: item.TLG_WI_PLAN_PK,
                            TLG_PRO_DAILY_INPUT_PK: item.PK,
                            TLG_IT_ITEM_PK: item.TLG_IT_ITEM_PK,
                            TES_USER_PK: this.user.PK,
                            TLG_SA_SALEORDER_D_PK: '',
                            PACKING_DT: this._formatDateToSave(new Date()),
                            PACKING_NO: 'PKR-',
                            PACKING_QTY: item.BAL_QTY,
                            PACKING_UOM: '',
                            PACKING_CONTAINER: '',
                            PACKING_CONTAINER_COLOR: '',
                            ORDER_NO: '',
                            LOT_NO: item.LOT_NO,
                            DELI_LOT: '',
                            TANK: '',
                            TLG_IN_WAREHOUSE_PK_IN: '',
                            TLG_IN_WAREHOUSE_PK_OUT: '',
                            TCO_BUSPARTNER_PK: '',
                            CUSTOMER_NM: '',
                            REMARK: '',
                            PACKING_FROM: '',
                            PACKING_TO: '',
                            USER_NM: this.user.USER_NM,
                            CRT_DT: '',
                            ITEM: '[' + item.ITEM_CODE + '] ' + item.ITEM_NAME,
                            WI_NO: item.WI_NO,
                            TLG_IN_WAREHOUSE_PK_MAT:''
                        };
                        this.$refs.grdData.addRowStruct(_rowSoData);
                    });
                    this.onClick('CLOSE');
                    break;
                case 'grdProdConfirm':
                case 'grdProdCancel':
                    let lstPK = "";
                    this.selectedRowsData.forEach(e => {
                        lstPK = lstPK + "," + e.PK;
                    });
                    if (lstPK == "") {
                        if (_obj == 'CONFIRM')
                            this.showNotification("warning", this.$t("pls_choose_1_row_to_confirm"), "", 500);
                        else
                            this.showNotification("warning", this.$t("pls_choose_1_row_to_cancel"), "", 500);
                        return;
                    }
                    const _dsoConfirm12 = {
                        type: "process",
                        updpro: "LG_PRO_4070110_PROD_INCOME",
                        para: [_obj, lstPK],
                    };
                    // console.log('[vng-154/dvg] > file: 4060100.vue > line 870 > onGetMWiPlan > this.mstData.PK', _dsoConfirm12);
                    let _rtnConfirm12 = await this._dsoCall(_dsoConfirm12, "process", false);
                    if (_rtnConfirm12) {
                        this.$refs.grdData.loadData();
                    }
                    break; 
                case 'SELECT_LOT':
                    this.$refs.grdDetail.getSelectRowsData().forEach(item => {
                        this.$refs.grdData.setCellValue('TLG_IT_ITEM_PK_MAT', item.INCOME_ITEM_PK, this._pk); 
                        this.$refs.grdData.setCellValue('PACKING_CONTAINER', '['+item.IN_ITEM_CODE+'] ' + item.IN_ITEM_NAME, this._pk);
                        this.$refs.grdData.setCellValue('TANK', item.IN_QTY, this._pk);
                        this.$refs.grdData.setCellValue('MAT_UOM', item.IN_UOM, this._pk);
                        this.$refs.grdData.setCellValue('TLG_ST_INCOME_D_PK', item.TLG_ST_INCOME_D_PK, this._pk);
                        this.$refs.grdData.setCellValue('TLG_IN_WAREHOUSE_PK_MAT', item.TLG_IN_WAREHOUSE_PK_MAT, this._pk); 
                    });
                    
                        // console.log('[vng-154/dvg] > file: 4070110.vue > line 842 > this.$refs.grdDetail.getSelectRowsData > this.l_pkq', this.l_pk);
                    // console.log('[vng-154/dvg] > file: 4060100.vue > line 1345 > this.$refs.grdDetail.getSelectRowsData > this.$refs.grdDetail.getSelectRowsData()', this.$refs.grdDetail.getSelectRowsData());
                    setTimeout(() => {
                        this.$refs.grdDetail.setDataSource([]);
                        this.dlgStockInLot = false;
                    }, 500);
                    break;
                case 'SEARCH_LOT':
                    this.$refs.grdDetail.loadData();
                    break;
            }
        },
        /*===[B]][event grid]==============*/
        onCellDblClickGrd(_event) {
            switch (_event.column.dataField) {
                case "ORDER_NO":
                    this.dlgPO = true;
                    this.l_tlg_it_item_pk = _event.data.TLG_IT_ITEM_PK;
                    this._pk = _event.data.PK;
                    break;
                case "PACKING_CONTAINER":
                    this.dlgStockInLot = true;
                    this.l_tlg_it_item_pk = _event.data.TLG_IT_ITEM_PK;
                    this._pk = _event.data.PK;
                    break;
            }
        },
        onChangeGrid(e) {
            this.selectedRowsData = e.selectedRowsData;
            // console.log('[vng-154/dvg] > file: 4070110.vue > line 739 > onChangeGrid > this.selectedRowsData', this.selectedRowsData);
        }
    }
}
</script>
<!--===[E][script]============================================================== [E][script] ===========================================================[E][script]===-->
<!--=================================================================
[Form info: 4070110 Packing result]
[crate][vng-154/dvg 2022.07.08] 
*********************Modify info********************** 

******************************************************
Notes: 
KPX WI - Lot No Rule : YYMM + ‘ProcessingType’ + Seq 3digit
Processing Type 0 : New, 1 : Rework, 2 : Blending
Ex : 22052001 
Ở VN chỉ có Blending nên dùng 2: Blending
=====================================================================-->
