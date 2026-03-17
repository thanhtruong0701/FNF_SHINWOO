<!--===[B][template]============================================================ [B][template] =========================================================[B][template]===-->
<template>
<v-container fluid class="pa-0" v-resize="onResize">
    <!--===[B][layout]===-->
    <v-row no-gutters>
        <!--right panel-->
        <v-col class="pa-1" cols="12">
            <v-row dense>
                <v-col cols="12">
                    <v-card>
                        <v-row dense class="pl-5 pt-2 pr-2">
                            <v-col cols="2">
                                <BaseCardLabel :title="$t('today')" @click="onClick('dbTopBar')">
                                    <template v-slot:append>
                                        <DatePicker :isClearable="true" :defaultType="'today'" :isDisabled="true" :inputValue="getToday" @returnValue="getToday = $event"></DatePicker>
                                    </template>
                                </BaseCardLabel>
                            </v-col>
                            <v-col cols="2">
                                <BaseCardLabel :title="$t('wi')" :value='arrTopBar.WI' />
                            </v-col>
                            <v-col cols="2">
                                <BaseCardLabel :title="$t('wi_result')" :value='arrTopBar.WI_RESULT' />
                            </v-col>
                            <v-col cols="2">
                                <BaseCardLabel :title="$t('wi_close')" :value='arrTopBar.WI_CLOSE' />
                            </v-col>
                            <v-col cols="2">
                                <BaseCardLabel :title="$t('result_slip')" :value='arrTopBar.RESULT_SLIP' />
                            </v-col>
                            <v-col cols="2">
                                <BaseCardLabel :title="$t('prod_income_slip')" :value='arrTopBar.PROD_IN_SLIP' />
                            </v-col>
                        </v-row>
                        <v-row dense class="pa-2">
                            <v-spacer></v-spacer>
                            <div class="d-flex">
                                <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onClick('grdSel')" :disabled="isProcessing" />
                                <BaseButton icon_type="add" :btn_text="$t('addnew')" @onclick="onClick('modifyData','NEW')" :disabled="isProcessing" />
                                <BaseButton icon_type="popup" :btn_text="$t('update')" @onclick="onClick('modifyData','MOD')" :disabled="isProcessing" />
                                <BaseButton icon_type="delete" :btn_text="$t('delete')" @onclick="onClick('grdDel')" :disabled="isProcessing" />
                                <BaseButton icon_type="excel" :btn_text="$t('excel')" @onclick="onClick('grdExcel','xlsx')" :disabled="isProcessing" />
                                <BaseButton icon_type="pdf" :btn_text="$t('pdf')" @onclick="onClick('grdExcel','pdf')" :disabled="isProcessing" />
                            </div>
                        </v-row>
                    </v-card>
                </v-col>
            </v-row>
            <v-row dense class="pl-5 pt-5 pr-2">
                <v-col cols="2">
                    <BaseSelect :label="$t('company')" v-model="selCompany" :lstData="cboCompany" item-text="TEXT" item-value="PK" />
                </v-col>
                <v-col cols="2">
                    <BaseSelect :label="$t('biz_center')" v-model="selBizPlace" :lstData="cboBizPlace" item-text="TEXT" item-value="PK" />
                </v-col>
                <v-col cols="2">
                    <BaseInput :label="$t('wi_no')" v-model="txtWiNo" />
                </v-col>
                <v-col cols="1">
                    <BaseDatePicker start :label="$t('wi_from')" v-model="dtWiFrom" />
                </v-col>
                <v-col cols="1">
                    <BaseDatePicker default :label="$t('wi_to')" v-model="dtWiTo" />
                </v-col>
                <v-col cols="2">
                    <BaseInput :label="$t('order_no')" v-model="txtPoNo" />
                </v-col>
                <v-col cols="2">
                    <BaseInput :label="$t('item')" v-model="txtItem" />
                </v-col>
            </v-row>
            <v-row dense>
                <v-col cols="12" class="pt-2">
                    <DataGridView ref="grdData" :filterRow="true" :max_height="grdInitHeight" :header="grdInitHeader" @cellClick="onGrdCellClick" :sel_procedure="grdProcSel" :filter_paras="grdSelParas" :upd_procedure="grdProcUpd" :update_paras="grdUpdParas" />
                </v-col>
            </v-row>
        </v-col>
    </v-row>

		<!-- dialog wi plan info -->
    <v-dialog max-width="1600" v-model="dlgModify" persistent>
        <v-card light :width="1600">
            <v-card-title class="headline primary-gradient white--text py-1 px-1">
                <span>{{ $t("wi_plan_info") }}</span>
                <v-spacer></v-spacer>
                <BaseButton :icon_color="'white'" btn_type="icon" icon_type="close_dialog" mdi-icon="mdi-close-thick" :btn_text="$t('close')" @onclick="onClick('POP_CLOSE')" />
            </v-card-title>
            <v-card-text>
                <v-row no-gutters class="pa-1 blue-grey lighten-5 rounded-sm">
                    <v-col cols="2" class="pr-1">
                        <BaseCardLabel :title="$t('multi_process_lot')">
                            <template v-slot:append>
                                <b>{{mstData.WI_NO}}</b>
                            </template>
                        </BaseCardLabel>
                    </v-col>
                    <v-col cols="1" class="pr-1 pt-2">
                        <BaseSelect :label="$t('type')" v-model="selMultiType" :lstData="cboMultiType" item-text="TEXT" item-value="PK" />
                    </v-col>
                    <v-col cols="1" class="pr-1 pt-2">
                        <BaseInput :label="$t('total_lot')" v-model="txtMultiLot" />
                    </v-col>
                    <v-col cols="2" class="pr-1 pt-2">
                        <BaseInput :label="$t('qty_of_lot')" v-model="txtMultiQtyOfLot" />
                    </v-col>
                    <v-col cols="1" class="pr-1 pt-2">
                        <BaseDatePicker start :label="$t('from')" v-model="dtMultiFrom" />
                    </v-col>
                    <v-col cols="1" class="pr-1 pt-2">
                        <BaseDatePicker today :label="$t('to')" v-model="dtMultiTo" />
                    </v-col>
                    <v-col cols="1" class="pl-2 pt-2 pr-2">
                        <div class="d-flex">
                            <BaseButton icon_type="process" :btn_text="$t('auto_create_multi_lot')" @onclick="onClick('POP_AUTO_CREATE')" :disabled="mstData.PK==''" />
                        </div>
                    </v-col>
                </v-row>
                <v-row no-gutters class="pa-2">
                    <v-spacer></v-spacer>
                    <div class="d-flex">
                        <!-- <BaseButton icon_type="copy" :btn_text="$t('copy')" @onclick="onClick('POP_COPY')" :disabled="isProcessing" /> -->

                        <BaseButton icon_type="add" :btn_text="$t('addnew')" @onclick="onClick('POP_ADD')" :disabled="isProcessing" />
                        <BaseButton icon_type="save" :btn_text="$t('save')" @onclick="onClick('POP_SAVE')" :disabled="isProcessing|| mstData.CONFIRM_YN == 'Y' " />
                        <BaseButton icon_type="delete" :btn_text="$t('delete')" @onclick="onClick('POP_DEL')" :disabled="isProcessing|| mstData.CONFIRM_YN == 'Y'" />
                        <BaseButton icon_type="confirm" :btn_text="$t((mstData.CONFIRM_YN == 'N'?'confirm':'cancel'))" @onclick="onClick('CONFIRM',(mstData.CONFIRM_YN == 'N'?'Y':'N'))" :disabled="isProcessing || mstData.RESULT_YN == 'Y' " />
                    </div>
                </v-row>
                <v-row no-gutters class="pa-1">
                    <v-col cols="6">
                        <v-row dense class="pl-2 pt-1 pr-2">
                            <v-col cols="3" class=" pb-1">
                                <div>
                                    <v-btn x-small class="blue lighten-4" dark> {{$t('wi_plan_register')}}</v-btn>
                                </div>
                            </v-col>
                            <v-col cols="5">
                                <BaseSelect :label="$t('company')" v-model="mstData.TCO_COMPANY_PK" :lstData="cboCompany" item-text="TEXT" item-value="PK" />
                            </v-col>
                            <v-col cols="4">
                                <BaseInput :label="$t('person_in_charge')" v-model="mstData.CHARGE_NM" />
                            </v-col>
                        </v-row>
                        <v-row dense class="pl-2 pt-1 pr-2">
                            <v-col cols="3">
                                <BaseInput :label="$t('seq')" v-model="mstData.PK" readonly />
                            </v-col>
                            <v-col cols="3">
                                <BaseInput :label="$t('wi_no')" v-model="mstData.WI_NO" readonly />
                            </v-col>
                            <v-col cols="2">
                                <BaseDatePicker today :label="$t('work_dt')" v-model="mstData.WORK_DT" :showClearable="false" />
                            </v-col>
                            <v-col cols="2">
                                <BaseSelect :label="$t('wi_type')" v-model="mstData.WI_TYPE" :lstData="cboWiType" item-text="NAME" item-value="CODE" />
                            </v-col>
                            <v-col cols="2">
                                <BaseSelect :label="$t('packing_type')" v-model="mstData.PACKING_TYPE" :lstData="cboPackingType" item-text="NAME" item-value="CODE" :text-all="$t('')" />
                            </v-col>
                        </v-row>
                        <v-row dense class="pl-2 pt-1 pr-2">
                            <v-col cols="6">
                                <BaseInput :label="$t('prod_item_code_name')" v-model="mstData.ITEM_CD_NM" @dblClick="onClick('FREE_ITEM')" readonly>
                                    <template v-slot:append>
                                        <v-tooltip bottom>
                                            <template v-slot:activator="{ on }">
                                                <v-icon v-on="on" :color="currentTheme" @click="onClick('FREE_ITEM')">mdi-window-restore</v-icon>
                                            </template>
                                        </v-tooltip>
                                    </template>
                                </BaseInput>
                            </v-col>
                            <v-col cols="2">
                                <BaseInput :label="$t('wi_uom')" v-model="mstData.UOM" readonly />
                            </v-col>
                            <v-col cols="4">
                                <BaseSelect :label="$t('routing')" v-model="mstData.TLG_ROUTING_ITEM_M_PK" :lstData="cboRouting" item-text="TEXT" item-value="PK" />
                            </v-col>
                        </v-row>
                        <v-row dense class="pl-2 pt-1 pr-2">
                            <v-col cols="2">
                                <BaseSelect :label="$t('type')" v-model="mstData.PLAN_TYPE" :lstData="cboPlanType" item-text="TEXT" item-value="PK" />
                            </v-col>
                            <v-col cols="4">
                                <BaseInput :label="$t('lot')" v-model="mstData.LOT_NO" />
                            </v-col>
                            <v-col cols="2">
                                <BaseInput :label="$t('wi_qty')" v-model="mstData.WI_QTY" number />
                            </v-col>
														<v-col cols="2">
                                <BaseInput :label="$t('cavity')" v-model="mstData.CAVITY_QTY" number />
                            </v-col>
														<v-col cols="2">
                                <BaseInput :label="$t('wi_lot_qty')" v-model="mstData.WI_LOT_QTY" number precision="2" readonly/>
                            </v-col>
                        </v-row>
                        <v-row dense class="pl-2 pt-1 pr-2">
                            <v-col cols="6">
                                <BaseInput :label="$t('specialty_remark')" v-model="mstData.REMARK" />
                            </v-col>
                            <v-col cols="6">
                                <BaseInput :label="$t('instruction_content')" v-model="mstData.NOTE3" />
                            </v-col>
                        </v-row>
                        <v-row dense class="pl-2 pt-1 pr-2">
                            <v-col cols="2">
                                <BaseSelect :label="$t('work_shift')" v-model="mstData.WORK_SHIFT" :lstData="cboWiShift" item-text="NAME" item-value="CODE" />
                            </v-col>
                            <v-col cols="2">
                                <BaseDatePicker :label="$t('start_date')" v-model="mstData.FROM_DT" />
                            </v-col>
                            <v-col cols="2">
                                <BaseDatePicker :label="$t('end_date')" v-model="mstData.TO_DT" />
                            </v-col>
                        </v-row>
                        <v-row dense class="pt-1 pr-1">
                            <v-col cols="2">
                                <v-btn x-small class="blue lighten-4" dark> {{$t('production_order_item_mapping')}}</v-btn>
                            </v-col>
                            <v-spacer />
                            <div class="d-flex">
                                <!-- <BaseButton icon_type="copy" :btn_text="$t('copy')" @onclick="onClick('POP_COPY')" :disabled="isProcessing" /> -->
                                <BaseButton icon_type="add" :btn_text="$t('addnew')" @onclick="onClick('POP_D1ADD')" :disabled="isProcessing" />
                                <!-- <BaseButton icon_type="save" :btn_text="$t('save')" @onclick="onClick('POP_D1SAVE')" :disabled="isProcessing" /> -->
                                <BaseButton icon_type="delete" :btn_text="$t('delete')" @onclick="onClick('POP_D1DEL')" :disabled="isProcessing" />
                            </div>
                        </v-row>
                        <v-row no-gutters>
                            <v-col cols="12" class="pr-3">
                                <DataGridView ref="grdD1Data" :filterRow="false" :max_height="260" :header="grdInitD1Header" :editable="true" :sel_procedure="'LG_SEL_4060101_POP_D1_01'" :filter_paras="[mstData.PK]" :upd_procedure="'LG_UPD_4060101_POP_D1_01'" :update_paras="['PK'
                                        , 'BLA'
                                        , 'TLG_SA_SALEORDER_D_PK'
                                        , 'TLG_WI_PLAN_PK'
                                        , 'PLAN_FROM_DT'
                                        , 'PLAN_TO_DT'
                                        , 'REMARK'
                                        , 'TLG_IT_ITEM_PK'
                                        , 'ITEM_ETD'
                                        , 'ORD_UOM'
                                        , 'ITEM_NAME'
                                        , 'ITEM_CODE'
                                        , 'PARTNER_NAME'
                                        , 'ORDER_DT'
                                        , 'PO_NO']" />
                            </v-col>
                        </v-row>
                    </v-col>
                    <v-col cols="6" class="pt-2">
                        <v-row no-gutters>
                            <v-col cols="12">
                                <div>
                                    <v-btn x-small class="blue lighten-4" dark> {{$t('production_process_routing')}}</v-btn>
                                </div>
                            </v-col>
                        </v-row>
                        <v-row no-gutters>
                            <v-col cols="12">
                                <DataGridView ref="grdD2Data" :filterRow="false" :max_height="250" :header="grdInitD2Header" @cellClick="onGrdD2CellClick" :sel_procedure="grdProcD2Sel" :filter_paras="grdSelD2Paras" :upd_procedure="grdProcD2Upd" :update_paras="grdUpdD2Paras" />
                            </v-col>
                        </v-row>
                        <v-row no-gutters class="pt-1">
                            <v-col cols="12">
                                <div>
                                    <v-btn x-small class="blue lighten-4" dark> {{$t('consumption_line_input')}}</v-btn>
                                </div>
                            </v-col>
                        </v-row>
                        <v-row no-gutters>
                            <v-col md="12">
                                <DataGridView ref="grdD3Data" @cellDblClick="onGrdD3CellClick" :header="grdInitD3Header" :max_height="250" :editable="true" :sel_procedure='grdProcD3Sel' :filter_paras="grdSelD3Paras" :upd_procedure="grdProcD3Upd" :update_paras="grdUpdD3Paras" @row-updated="checkUpdatedItem" />
                            </v-col>
                            <!-- <v-col cols="12">
                                <DataGridView ref="grdD3Data" :filterRow="false" :max_height="250" :header="grdInitD3Header" :sel_procedure="grdProcD3Sel" :filter_paras="grdSelD3Paras" :upd_procedure="grdProcD3Upd" :update_paras="grdUpdD3Paras" />
                            </v-col> -->
                        </v-row>
                    </v-col>
                </v-row>
            </v-card-text>
        </v-card>
    </v-dialog>
    <v-dialog max-width="1000" v-model="dlgItemPop" persistent>
        <v-card light :width="1000">
            <v-card-title class="headline primary-gradient white--text py-1 px-1">
                <span>{{ $t("po_item_production") }}</span>
                <v-spacer></v-spacer>
                <BaseButton :icon_color="'white'" btn_type="icon" icon_type="close_dialog" mdi-icon="mdi-close-thick" :btn_text="$t('close')" @onclick="dlgItemPop = false" />
            </v-card-title>
            <v-card-text>
                <v-row no-gutters class="pa-2">
                    <v-spacer></v-spacer>
                    <div class="d-flex">
                        <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onClick('SEARCH_ITEM')" :disabled="isProcessing" />
                        <BaseButton icon_type="select" :btn_text="$t('select')" @onclick="callBackFreeItem" :disabled="isProcessing" />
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
                <v-row dense class="pl-2 pt-1 pr-2" v-show="selectModeGrid=='Single'?true:false">
                    <v-col cols="3">
                        <BaseSelect :label="$t('factory')" v-model="selFactory" :lstData="cboFactory" item-text="TEXT" item-value="PK" />
                    </v-col>
                    <v-col cols="3">
                        <BaseSelect :label="$t('item_group')" v-model="selItemGroup" :lstData="cboItemGroup" item-text="CODEDESC" item-value="CODEKEY" />
                    </v-col>
                    <v-col cols="3">
                        <BaseInput :label="$t('item')" v-model="txtItemInfo" />
                    </v-col>
                    <v-col cols="3">
                        <BaseSelect :label="$t('have_wi')" v-model="selHaveWi" :lstData="cboHaveWi" item-text="NAME" item-value="CODE" />
                    </v-col>
                </v-row>
                <v-row no-gutters>
                    <v-col cols="12">
                        <DataGridView ref="grdItem" :editable="false" :select_mode="selectModeGrid" :filterRow="false" :max_height="300" :header="grdInitItemHeader" @cellClick="onGrdItemCellClick" sel_procedure="LG_SEL_4060101_ITEM" :filter_paras="[txtOrderNo,txtDeliTo,dtOrderFrom,dtOrderTo,txtItemInfo,selItemGroup,selHaveWi,selFactory,l_tlg_it_item_pk]" />
                    </v-col>
                </v-row>
            </v-card-text>
        </v-card>
    </v-dialog>
    <v-dialog max-width="1000" v-model="dlgStockInLot" persistent>
        <v-card light :width="1000">
            <v-card-title class="headline primary-gradient white--text py-1 px-1">
                <span>{{ $t("bom_maping_stock_in_lot_no") }}</span>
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
                        <DataGridView ref="grdDetail" :editable="false" :filterRow="true" :max_height="300" :header="grdStockInBomLot" sel_procedure="LG_SEL_4060101_BOM_LOT" :filter_paras="[txtBomItemPk]" />
                    </v-col>
                </v-row>
            </v-card-text>
        </v-card>
    </v-dialog>
    <!--===[E][layout]===-->
    <!--===[B][include component tag]===-->
    <confirm-dialog ref="dlgConfirm" @onConfirm="onrtnConfirm"></confirm-dialog>
    <!-- <free-item-dialog ref="dlgItemPop" @callBackData="callBackFreeItem" /> -->
    <!--===[E][include component tag]===-->
</v-container>
</template>

<!--===[E][template]============================================================ [E][template] =========================================================[E][template]===-->
<!--===[B][script]============================================================== [B][script] ===========================================================[B][script]===-->

<script>
/*===[B][import components address]==================*/
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import FreeItemDialog from '@/components/dialog/FreeItemDialog'
/*===[E][import components address]==================*/
export default {
    /*===[B][components]===================*/
    components: {
        ConfirmDialog,
        FreeItemDialog
    },
    /*===[B][data]=========================*/
    data: () =>
        ({
            actClick: '',
            actGrid: '',
            getToday: '',
            selCompany: "",
            cboCompany: [],
            selBizPlace: "",
            cboBizPlace: [],
            txtWiNo: "",
            dtWiFrom: "",
            dtWiTo: "",
            txtPoNo: "",
            txtItem: "",
            dlgModify: false,
            arrTopBar: {},
            selMultiType: "",
            txtMultiLot: "",
            txtMultiQtyOfLot: "",
            dtMultiFrom: "",
            dtMultiTo: "",
            mstData: [],
            mstParam: [],
            mstParamS: [],
            _rowMData: {},
            cboLineGroup: [],
            cboLine: [],
            cboWProcess: [],
            cboWiShift: [],
            cboRouting: [],
            cboWiType: [],
            cboPackingType: [],
            dlgItemPop: false,
            txtItemCD: "",
            txtItemNM: "",
            _rowItem: {},
            txtOrderNo: "",
            txtDeliTo: "",
            dtOrderFrom: "",
            dtOrderTo: "",
            selFactory: "",
            cboFactory: [],
            selItemGroup: "",
            cboItemGroup: [],
            txtItemInfo: "",
            selHaveWi: 'ALL',
            selectModeGrid: "Single",
            l_tlg_it_item_pk: "",
            l_tlg_routin_wi: "",
            itemWP: "",
            lstWP: [],
            itemST: "",
            lstST: [],
            dlgStockInLot: false,
            l_pk: null,
            txtBomItemPk: null,
        }),
    /*===[B][created]======================*/
    async created() {
        this.arrTopBar = {
            WI: '0',
            WI_RESULT: '0',
            WI_CLOSE: '0',
            RESULT_SLIP: '0',
            PROD_IN_SLIP: '0'
        }
        this._getCompany();
        this.selCompany = this.user.TCO_COMPANY_PK;

        let lstCommoncode = await this._getCommonCode2(['LGPC0020', 'BPG006', 'BPG005'], this.user.TCO_COMPANY_PK);
        if (lstCommoncode.length == 0 || lstCommoncode == null) {
            console.info("Please check common code data. Cannot get common code.");
            return;
        }
        this.cboWiShift = lstCommoncode[0];
        this.cboWiType = lstCommoncode[1];
        this.cboPackingType = lstCommoncode[2];
        this.LG_SYS_GET_FACTORY();
        this.initMstPara();
        this.initMstData();
        this.initDataList();
        console.clear();
    },
    /*===[B][watch]========================*/
    watch: {
        selCompany(val) {
            if (val) {
                this._getBizPlace();
                this.LG_LST_FREEITEM_DIALOG()
                this.onClick('dbTopBar');
                this.onGetLineGroup();
            }
        },
        dlgModify(val) {
            if (val == false) {
                this.mstData.PK = '';
                this.initMstData();
                this.OnTopBar();
            }
        },
        "mstData.TCO_COMPANY_PK"(val) {
            if (val) {
                this.LG_LST_FREEITEM_DIALOG()
            }
        },
        "mstData.TLG_ROUTING_ITEM_M_PK"(val) {
            if (val) {
                setTimeout(() => {
                    this.$refs.grdD2Data.loadData();
                }, 2000);
            }
        },
        "mstData.TLG_IT_ITEM_PK"(val) {
            this.onGetRounting('1');
        }
        // "mstData.TLG_PB_LINE_GROUP_PK"(val) {
        //     if (val) {
        //         this.onGetLine();
        //     }
        // },
        // "mstData.TLG_PB_LINE_PK"(val) {
        //     if (val) {
        //         this.onGetWProcess();
        //     }
        // },
        // "mstData.TLG_PB_WORK_PROCESS_PK"(val) {
        //     if (val) {
        //         this.onGetRounting();
        //     }
        // },
    },
    /*===[B][computed]======================*/
    computed: {
        user() {
            return this.$store.getters["auth/user"]
        },
        cboMultiType() {
            let _cboMultiType = [{
                PK: 'DAY',
                TEXT: 'DAY'
            }, {
                PK: 'SHIFT',
                TEXT: 'SHIFT'
            }]
            return this.cboWiShift;
        },
        cboHaveWi() {
            let _cboHaveWi = [{
                CODE: 'Y',
                NAME: 'Y'
            }, {
                CODE: 'N',
                NAME: 'N'
            }, {
                CODE: 'ALL',
                NAME: 'ALL'
            }]
            return _cboHaveWi;
        },
        cboPlanType() {
            let _cboPlanType = [{
                PK: '0',
                TEXT: this.$t('new')
            }, {
                PK: '1',
                TEXT: this.$t('rework')
            }, {
                PK: '2',
                TEXT: this.$t('blending')
            }]
            return _cboPlanType;
        },
        grdInitHeight() {
            return this._calculateHeight(this.formContainerHeight, 75)
        },
        grdProcSel() {
            const grdProcSel = 'LG_SEL_4060101_01_NOCACHE';
            return grdProcSel;
        },
        grdProcUpd() {
            const grdProcUpd = 'LG_UPD_4060101_01';
            return grdProcUpd;
        },
        grdUpdParas() {
            const grdUpdParas = ['PK'];
            return grdUpdParas;
        },
        grdSelParas() {
            const grdSelParas = [this.selCompany, this.selBizPlace, this.txtWiNo, this.dtWiFrom, this.dtWiTo, this.txtPoNo, this.txtItem];
            return grdSelParas;
        },
        grdInitHeader() {
            const _grdInitDHeader = [{
                    dataField: "SEQ",
                    caption: this.$t("no"),
                    width: "auto",
                    dataType: "number",
                    formatFloat: 0,
                    fixed: true,
                    editable: false
                }, {
                    dataField: "WI_NO",
                    caption: this.$t("wi_no"),
                    width: "auto",
                    fixed: true,
                    editable: false
                }, {
                    dataField: "WI_DATE",
                    caption: this.$t("wi_date"),
                    width: "auto",
                    dataType: "date",
                    fixed: true,
                    editable: false
                }, {
                    dataField: "LOT_NO",
                    caption: this.$t("lot_no"),
                    width: "auto",
                    fixed: true,
                    editable: false
                },
                // {
                //     dataField: "LINE_MACHINE",
                //     caption: this.$t("line_machine"),
                //     width: "auto",
                //     fixed: true,
                //     editable: false
                // }, 
                // {
                //     dataField: "PROD_ORDER_NO",
                //     caption: this.$t("prod_order_no"),
                //     width: "auto",
                //     fixed: true,
                //     editable: false
                // },
                {
                    dataField: "PROD_ITEM_CD_NM",
                    caption: this.$t("prod_item_cd_nm"),
                    width: "auto",
                    fixed: true,
                    editable: false
                }, {
                    dataField: "UOM",
                    caption: this.$t("uom"),
                    width: "auto",
                    editable: false
                }, {
                    dataField: "WI_QTY",
                    caption: this.$t("wi_qty"),
                    width: "auto",
                    dataType: "number",
                    formatFloat: 0,
                    editable: false
                }, {
                    dataField: "WI_START_DT",
                    caption: this.$t("wi_start_dt"),
                    width: "auto",
                    dataType: "date",
                    editable: false
                }, {
                    dataField: "WI_END_DT",
                    caption: this.$t("wi_end_dt"),
                    width: "auto",
                    dataType: "date",
                    editable: false
                }, {
                    dataField: "PERSON_CHARGE",
                    caption: this.$t("person_charge"),
                    width: "auto",
                    editable: false
                }, {
                    dataField: "CONTENT",
                    caption: this.$t("content"),
                    width: "auto",
                    editable: false
                }, {
                    dataField: "SPECIALTY_REMARK",
                    caption: this.$t("specialty_remark"),
                    width: "auto",
                    editable: false
                }
                /*, {
                                    dataField: "REMARK",
                                    caption: this.$t("remark"),
                                    width: "auto",
                                    editable: false
                                },*/
            ];
            return _grdInitDHeader;
        },
        grdProcD2Sel() {
            const _grdProcD2Sel = 'LG_SEL_4060101_POP_D2_01';
            return _grdProcD2Sel;
        },
        grdProcD2Upd() {
            const _grdProcD2Upd = 'LG_UPD_4060101_POP_D2_01';
            return _grdProcD2Upd;
        },
        grdUpdD2Paras() {
            const _grdUpdD2Paras = ['PK', 'TLG_PB_WORK_PROCESS_PK', 'VIRTUAL_ITEM_PK', 'TLG_PB_LINE_PK', 'TLG_ROUTING_ITEM_D_PK', 'TLG_ROUTING_M_PK', 'TLG_ROUTING_D_PK', 'TLG_ROUTING_ITEM_M_PK', 'CONS_QTY', 'TLG_IT_ITEM_PK', 'WP_SEQ', 'TLG_SA_SALEORDER_D_PK', 'TLG_WI_PLAN_PK', 'PLAN_FROM_DT', 'PLAN_TO_DT', 'REMARK', 'START_TIME', 'END_TIME', 'TLG_PB_LINE_GROUP_PK'];
            return _grdUpdD2Paras;
        },
        grdSelD2Paras() {
            const _grdSelD2Paras = [this.mstData.PK, this.mstData.TLG_IT_ITEM_PK, this.mstData.TLG_ROUTING_ITEM_M_PK];
            return _grdSelD2Paras;
        },
        grdInitD2Header() {
            let _grdInitD2Header = [{
                dataField: "WP_SEQ",
                caption: this.$t("no"),
                width: "auto",
                dataType: "number",
                formatFloat: 0,
                fixed: true,
                editable: false
            },
						 {
                dataField: "WP_NAME",
                caption: this.$t("word_process"),
                width: "auto",
                fixed: true,
                editable: false
            }, 
						{
                dataField: "TLG_PB_LINE_GROUP_PK",
                caption: this.$t("line_group"),
                width: "auto",
                fixed: true,
                editable: true,
								lookup: { dataSource: this.cboLineGroup, displayExpr: 'TEXT', valueExpr: 'PK'  }
            },
						{
                dataField: "PLAN_FROM_DT",
                caption: this.$t("plan_start_time"),
                width: "auto",
                dataType: "date",
                // fixed: true,
                editable: true
            }, {
                dataField: "START_TIME",
                caption: this.$t("start_time"),
                width: "auto",
                dataType: "time",
                // fixed: true,
                editable: true
            }, {
                dataField: "PLAN_TO_DT",
                caption: this.$t("plan_end_time"),
                width: "auto",
                dataType: "date",
                // fixed: true,
                editable: true
            }, {
                dataField: "END_TIME",
                caption: this.$t("end_time"),
                width: "auto",
                dataType: "time",
                // fixed: true,
                editable: true
            }, {
                dataField: "WI_DATE2",
                caption: this.$t("time"),
                width: "auto",
                editable: false
            }, {
                dataField: "WI_DATE3",
                caption: this.$t("person_charge"),
                width: "auto",
                editable: false
            }, {
                dataField: "REMARK",
                caption: this.$t("remark"),
                width: "auto",
                editable: true
            }, ]
            return _grdInitD2Header;
        },
        grdProcD3Sel() {
            const _grdProcD3Sel = 'LG_SEL_4060101_POP_D3_01';
            return _grdProcD3Sel;
        },
        grdProcD3Upd() {
            const _grdProcD3Upd = 'LG_UPD_4060101_POP_D3_01';
            return _grdProcD3Upd;
        },
        grdUpdD3Paras() {
            const _grdUpdD3Paras = [
                // '_rowstatus',
                "SEQ",
                "PK", // or "BOM_D_PK",
                "PARENT_PK",
                "CHILD_PK",
                "ITEM_CODE",
                "ITEM_NAME",
                "CUST_ITEM_CODE",
                "CUST_ITEM_NAME",
                "CHILD_UOM",
                "LOT_QTY",
                "NET_QTY", // is  "NET_WEIGHT",
                "PROD_QTY",
                "NEED_QTY",
                "LOSS_RATE",
                "CONS_QTY",
                "CHILD_REF_UOM",
                "NEED_REF_QTY",
                "DESCRIPTION",
                "P_C",
                "TLG_PB_WORK_PROCESS_PK",
                "SOURCE_TYPE",
                "APPLY_FROM",
                "APPLY_TO",
                "BOM_UOM",
                "BOM_LEAF_YN",
                "REF_UOM",
                "REF_SEQ",
                "CHILD_MAIN_YN",
                "TLG_ST_INCOME_D_PK",
                "LOT_NO"
            ];
            return _grdUpdD3Paras;
        },
        grdSelD3Paras() {
            const _grdSelD3Paras = [this.mstData.PK, this.l_tlg_routin_wi];
            return _grdSelD3Paras;
        },
        grdInitD3Header() {
            let headerMaterial = [{
                    dataField: "SEQ",
                    caption: this.$t("seq"),
                },
                {
                    dataField: "ITEM_CODE",
                    caption: this.$t("item_code"),
                },
                {
                    dataField: "ITEM_NAME",
                    caption: this.$t("item_name"),
                },
                {
                    dataField: "CUST_ITEM_CODE",
                    caption: this.$t("cust_item_code"),
                    visible: false,
                },
                {
                    dataField: "CUST_ITEM_NAME",
                    caption: this.$t("cust_item_name"),
                    visible: false,
                },
                {
                    dataField: "LOT_NO",
                    caption: this.$t("lot_no"),
                    editable: false
                },
                {
                    dataField: "LOT_QTY",
                    caption: this.$t("lot_qty"),
                    formatFloat: 2,
                    dataType: "number",
                },
                {
                    dataField: "NET_QTY",
                    caption: this.$t("net_weight"),
                    formatFloat: 6,
                    dataType: "number",
                },
                {
                    dataField: "PROD_QTY",
                    caption: this.$t("prod_qty"),
                    formatFloat: 6,
                    dataType: "number",
                },
                {
                    dataField: "NEED_QTY",
                    caption: this.$t("need_qty"),
                    formatFloat: 6,
                    allowEditing: false,
                    dataType: "number",
                },
                {
                    dataField: "LOSS_RATE",
                    caption: this.$t("loss_rate"),
                    formatFloat: 1,
                    dataType: "number",
                },
                {
                    dataField: "CONS_QTY",
                    caption: this.$t("cons_qty"),
                    allowEditing: false,
                    formatFloat: 6,
                    dataType: "number",
                },
                {
                    dataField: "REMARK",
                    caption: this.$t("remark"),
                },
                {
                    dataField: "TLG_PB_WORK_PROCESS_PK",
                    caption: this.$t("input_wp"),
                    allowEditing: false,
                    lookup: {
                        dataSource: this.lstWP,
                        displayExpr: "WP_NAME",
                        valueExpr: "PK",
                    },
                },
                {
                    dataField: "SOURCING_TYPE",
                    caption: this.$t("sourcing_type"),
                    allowEditing: false,
                    lookup: {
                        dataSource: this.lstST,
                        displayExpr: "NAME",
                        valueExpr: "CODE",
                    },
                },
                {
                    dataField: "MAIN",
                    caption: this.$t("main"),
                },
            ];
            return headerMaterial;
        },
        grdInitD1Header() {
            let _grdInitD2Header = [{
                dataField: "SEQ",
                caption: this.$t("no"),
                width: "auto",
                dataType: "number",
                formatFloat: 0,
                // fixed: true,
                allowEditing: false
            }, {
                dataField: "PARTNER_NAME",
                caption: this.$t("customer"),
                width: "auto",
                // fixed: true,
                allowEditing: false
            }, {
                dataField: "PO_NO",
                caption: this.$t("order_no"),
                width: "auto",
                // fixed: true,
                allowEditing: false
            }, {
                dataField: "ORDER_DT",
                caption: this.$t("order_date"),
                width: "auto",
                dataType: "date",
                // fixed: true,
                allowEditing: true
            }, {
                dataField: "ITEM_ETD",
                caption: this.$t("etd"),
                width: "auto",
                dataType: "date",
                // fixed: true,
                allowEditing: true
            }, {
                dataField: "BLA",
                caption: this.$t("order_qty"),
                width: "auto",
                dataType: "number",
                formatFloat: 0,
                allowEditing: true
            }, {
                dataField: "REMARK",
                caption: this.$t("remark"),
                width: "auto",
                allowEditing: true
            }, ]
            return _grdInitD2Header;
        },
        grdInitItemHeader() {
            const _grdInitItemHeader = [{
                    dataField: "ORD_TYPE",
                    caption: this.$t("ord_type"),
                    width: "auto",
                    fixed: true,
                    allowEditing: false
                },
                {
                    dataField: "PO_NO",
                    caption: this.$t("po_no"),
                    width: "auto",
                    fixed: true,
                    allowEditing: false
                },
                {
                    dataField: "ORDER_DT",
                    caption: this.$t("order_dt"),
                    width: "auto",
                    fixed: true,
                    allowEditing: false
                },
                {
                    dataField: "PARTNER_NAME",
                    caption: this.$t("partner_name"),
                    width: "auto",
                    fixed: true,
                    allowEditing: false
                }, {
                    dataField: "ITEM_CODE",
                    caption: this.$t("item_code"),
                    width: "auto",
                    fixed: true,
                    allowEditing: false
                }, {
                    dataField: "ITEM_NAME",
                    caption: this.$t("item_name"),
                    width: "auto",
                    fixed: true,
                    allowEditing: false
                }, {
                    dataField: "PRODUCTION_CODE",
                    caption: this.$t("production_code"),
                    width: "auto",
                    fixed: true,
                    allowEditing: false
                }, {
                    dataField: "UOM",
                    caption: this.$t("uom"),
                    width: "auto",
                    fixed: true,
                    allowEditing: false
                }, {
                    dataField: "ST_ORD_QTY",
                    caption: this.$t("st_ord_qty"),
                    width: "auto",
                    fixed: true,
                    allowEditing: false
                }, {
                    dataField: "BOOKING_QTY",
                    caption: this.$t("booking_qty"),
                    width: "auto",
                    fixed: true,
                    allowEditing: false
                }, {
                    dataField: "BLA",
                    caption: this.$t("bla"),
                    width: "auto",
                    fixed: true,
                    allowEditing: false
                }, {
                    dataField: "ORD_UOM",
                    caption: this.$t("ord_uom"),
                    width: "auto",
                    fixed: true,
                    allowEditing: false
                }, {
                    dataField: "ORD_QTY",
                    caption: this.$t("ord_qty"),
                    width: "auto",
                    fixed: true,
                    allowEditing: false
                }, {
                    dataField: "CAVITY_QTY",
                    caption: this.$t("cavity_qty"),
                    width: "auto",
                    fixed: true,
                    allowEditing: false
                }
            ];
            return _grdInitItemHeader;
        },
        grdStockInBomLot() {
            let _grdStockInBomLot = [{
                    dataField: 'SEQ',
                    caption: this.$t('seq'),
                    allowEditing: false
                },
                {
                    dataField: 'REF_NO',
                    caption: this.$t('ref_no'),
                    allowEditing: true
                },
                {
                    dataField: 'IN_ITEM_CODE',
                    caption: this.$t('in_item_code'),
                    allowEditing: false
                },
                {
                    dataField: 'IN_ITEM_NAME',
                    caption: this.$t('in_item_name'),
                    allowEditing: false
                },
                {
                    dataField: 'ITEM_BC',
                    caption: this.$t('item_bc'),
                    allowEditing: false,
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
            return _grdStockInBomLot;
        }
    },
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

        },
        async LG_SYS_GET_FACTORY() {
            const dso = {
                type: "list",
                selpro: "LG_SYS_FACTORY",
                para: [this.user.PK, "6"],
            };
            this.cboFactory = await this._dsoCall(dso, "select", false);
            if (this.cboFactory.length > 0) {
                this.selFactory = this.cboFactory[0]["PK"];
            }
        },
        // this
        async LG_LST_FREEITEM_DIALOG() {
            const dso = {
                type: 'list',
                selpro: 'LG_LST_FREEITEM_DIALOG',
                para: ["ITEMGRP", this.mstData.TCO_COMPANY_PK, this.user.PK, '']
            }
            this.cboItemGroup = await this._dsoCall(dso, 'select', false);
            this.cboItemGroup.unshift({
                CODEKEY: "",
                CODEDESC: "All"
            });
            if (this.cboItemGroup.length > 0) {
                this.selItemGroup = this.cboItemGroup[0].CODEKEY;
            }
        },
        async initDataList() {
            const dso = {
                type: "list",
                selpro: "LG_SEL_LST_4025000",
                para: ["WP"],
            };
            const res1 = await this._dsoCall(dso, "select", false);
            if (res1.length > 0) {
                this.lstWP = res1;
                // this.itemWP = this.lstWP[0].PK;
            }
            const res2 = await this._getCommonCode2(["LGPC0210"]);
            if (res2[0].length > 0) {
                this.lstST = res2[0];
                // this.itemST = this.lstST[0].CODE;
            }
        },
        initMstPara() {
            this.mstParamS = ["_rowstatus", "PK", "TLG_IT_ITEM_PK", "TLG_PB_LINE_GROUP_PK", "TLG_PB_LINE_PK", "TLG_PB_PROCESS_PK", "TLG_PB_WORK_PROCESS_PK",
                "WI_QTY", "TLG_SA_SALEORDER_D_PK", "BOM_VERSION", "TLG_BOM_WI_PK", "TLG_WI_PLAN_MASTER_PK", "COPY_WI_PLAN_PK", "TLG_KL_RF_DESIGN_MAP_PK",
                "TLG_MA_MOLD_PK", "TCO_COMPANY_PK", "CHARGERPK", "TLG_ROUTING_ITEM_M_PK", "MANUAL", "CONFIRM_YN", "STOP_YN", "WORK_DT", "FROM_DT", "TO_DT",
                "WORK_SHIFT", "PACKING_TYPE", "LOT_NO", "PLAN_TYPE", "WI_NO", "WI_TYPE", "NOTE3", "REVISION_NO", "STOP_BY", "SO_NO", "REMARK", "OPER_SEQ", "RESULT_YN",
								"CAVITY_QTY", "WI_LOT_QTY"
            ];

            this.mstParam = ["_rowstatus", "PK", "TLG_IT_ITEM_PK", "TLG_PB_LINE_GROUP_PK", "TLG_PB_LINE_PK", "TLG_PB_PROCESS_PK", "TLG_PB_WORK_PROCESS_PK", "WI_QTY",
                "TLG_SA_SALEORDER_D_PK", "BOM_VERSION", "TLG_BOM_WI_PK", "TLG_WI_PLAN_MASTER_PK", "COPY_WI_PLAN_PK", "TLG_KL_RF_DESIGN_MAP_PK", "TLG_MA_MOLD_PK",
                "TCO_COMPANY_PK", "CHARGERPK", "TLG_ROUTING_ITEM_M_PK", "MANUAL", "CONFIRM_YN", "STOP_YN", "WORK_DT", "FROM_DT", "TO_DT", "WORK_SHIFT", "PACKING_TYPE", "LOT_NO",
                "PLAN_TYPE", "WI_NO",
                "WI_TYPE", "NOTE3", "REVISION_NO", "STOP_BY", "SO_NO", "REMARK", "OPER_SEQ", "RESULT_YN", 'ITEM_CD_NM', 'CHARGE_NM', "UOM"
            ];
        },
        initMstData() {
            this.mstData = {
                _rowstatus: 'i',
                PK: '0',
                TLG_IT_ITEM_PK: '',
                TLG_PB_LINE_GROUP_PK: '',
                TLG_PB_LINE_PK: '',
                TLG_PB_PROCESS_PK: '',
                TLG_PB_WORK_PROCESS_PK: '',
                WI_QTY: '0',
                TLG_SA_SALEORDER_D_PK: '',
                BOM_VERSION: '',
                TLG_BOM_WI_PK: '',
                TLG_WI_PLAN_MASTER_PK: '',
                COPY_WI_PLAN_PK: '',
                TLG_KL_RF_DESIGN_MAP_PK: '',
                TLG_MA_MOLD_PK: '',
                TCO_COMPANY_PK: this.user.TCO_COMPANY_PK,
                CHARGERPK: this.user.PK,
                TLG_ROUTING_ITEM_M_PK: '',
                MANUAL: 'Y',
                CONFIRM_YN: 'N',
                STOP_YN: 'N',
                WORK_DT: this._formatDateToSave(new Date()),
                FROM_DT: this._formatDateToSave(new Date()),
                TO_DT: '',
                WORK_SHIFT: this.cboWiShift[0].CODE,
                PACKING_TYPE: '',
                LOT_NO: '',
                PLAN_TYPE: this.cboPlanType[2].PK,
                WI_NO: '',
                WI_TYPE: this.cboWiType[0].CODE,
                NOTE3: '',
                REVISION_NO: '',
                STOP_BY: '',
                SO_NO: '',
                REMARK: '',
                OPER_SEQ: '',
                RESULT_YN: 'N',
                ITEM_CD_NM: '',
                CHARGE_NM: '[' + this.user.USER_ID + ']' + this.user.USER_NAME,
                UOM: "",
								CAVITY_QTY: '1',
								WI_LOT_QTY: '0'
            };
            this.cboRouting = [];
        },
        /*===[B][event click]==============*/
        async onClick(_action, _obj = "") {
            this.actClick = _action;
            switch (_action) {
                case 'dbTopBar':
                    this.OnTopBar();
                    break;
                case 'grdSel':
                    this.$refs.grdData.loadData();
                    break;
                case 'grdDel':
                    if (this._rowMData == undefined || this._rowMData.lenght == 0) {
                        this.showNotification("warning", this.$t("pls_choose_1_row_to_delete"), "", 1000);
                        return;
                    }
                    this.actClick = "del"
                    this.$refs.dlgConfirm.showConfirm(this.$t("do_you_want_to_delete"), null, false);
                    break;
                case 'grdExcel':

                    break;
                case 'modifyData':
                    if (_obj == 'NEW') {
                        this.initMstData();
                        this.dlgModify = true;
                        setTimeout(() => {
                            this.$refs.grdD1Data.setDataSource([]);
                            this.$refs.grdD2Data.setDataSource([]);
                            this.$refs.grdD3Data.setDataSource([]);
                        }, 500);
                    }
                    if (_obj == 'MOD') {
                        if (Number(this.mstData.PK) == 0) {
                            this.showNotification("info", this.$t("pls_select_wi_plan_to_modify"), "", 1000);
                            return;
                        }
                        this.mstData.PK = this._rowMData.PK;
                        this.onGetMWiPlan(_obj)
                    }
                    break;
                case 'POP_AUTO_CREATE':
                    this.showNotification("warning", this.$t("not_yet"), "", 1000);
                    break;
                case 'POP_COPY':
                    // if (this.mstData._rowstatus == 'i') {
                    //     this.showNotification("warning", this.$t("pls_save_before_copy"), "", 1000);
                    //     return;
                    // }
                    // this.mstData._rowstatus = "c";
                    // this.onSetMWiPlan();
                    break;
                case 'POP_ADD':
                    this.initMstData();

                    this.$refs.grdD1Data.setDataSource([]);
                    this.$refs.grdD2Data.setDataSource([]);
                    this.$refs.grdD3Data.setDataSource([]);
                    // this.onGetMWiPlan();
                    // setTimeout(() => {
                    //     this.$refs.grdD1Data.loadData();
                    //     this.$refs.grdD2Data.loadData();
                    // }, 3000);
                    break;
                case 'POP_SAVE':
                    // console.log(this.$refs.grdD2Data.getDataSource());
                    // return;
                    if (Number(this.mstData.PK) == 0) {
                        this.mstData._rowstatus = "i";
                    } else {
                        this.mstData._rowstatus = "u";
                    }
                    this.onSetMWiPlan();
                    break;
                case 'POP_DEL':
                    this.mstData._rowstatus = "d"
                    this.onSetMWiPlan();
                    break;
                case "FREE_ITEM":
                    this.selectModeGrid = "Single";
                    this.l_tlg_it_item_pk = "";
                    this.dlgItemPop = true;
                    break;
                case "POP_CLOSE":
                    this.mstData = [];
                    this.$refs.grdD1Data.setDataSource([]);
                    this.$refs.grdD2Data.setDataSource([]);
                    this.$refs.grdD3Data.setDataSource([]);
                    setTimeout(() => {
                        this.dlgModify = false;
                    }, 1000);
                    break;
                case "SEARCH_ITEM":
                    this.$refs.grdItem.loadData();
                    break;
                case "POP_D1ADD":
                    if (Number(this.mstData.TLG_IT_ITEM_PK) == 0) {
                        this.showNotification("info", this.$t("pls_choose_item_first"), "", 1000);
                        return;
                    }
                    this.l_tlg_it_item_pk = this.mstData.TLG_IT_ITEM_PK;
                    this.selectModeGrid = "Multiple";
                    this.dlgItemPop = true;
                    break;
                case "POP_D1SAVE":
                    this.$refs.grdD1Data.saveData();
                    break;
                case "POP_D1DEL":
                    this.$refs.grdD1Data.deleteRows();
                    this.$refs.grdD1Data.saveData();
                    break;
                case "CONFIRM":
                    const _dsoConfirm = {
                        type: "process",
                        updpro: "LG_PRO_4060101_POP_CFM_01",
                        para: [_obj, this.mstData.PK],
                    };
                    // console.log('[vng-154/dvg] > file: 4060101.vue > line 870 > onGetMWiPlan > this.mstData.PK', this.mstData.PK);
                    let _rtnConfirm = await this._dsoCall(_dsoConfirm, "process", false);
                    if (_rtnConfirm) {
                        this.onGetMWiPlan();
                    }
                    break;
                case 'SELECT_LOT':
                    this.$refs.grdDetail.getSelectRowsData().forEach(item => {
                        this.$refs.grdD3Data.setCellValue('LOT_NO', item.LOT_NO, this.l_pk)
                        this.$refs.grdD3Data.setCellValue('TLG_ST_INCOME_D_PK', item.TLG_ST_INCOME_D_PK, this.l_pk)
                    });
                    // console.log('[vng-154/dvg] > file: 4060101.vue > line 1345 > this.$refs.grdDetail.getSelectRowsData > this.$refs.grdDetail.getSelectRowsData()', this.$refs.grdDetail.getSelectRowsData());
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
        callBackFreeItem() {
            let objData = this._rowItem;
            if (objData) {
                switch (this.selectModeGrid) {
                    case 'Single':
                        this.mstData.TLG_IT_ITEM_PK = objData.TLG_IT_ITEM_PK
                        this.mstData.ITEM_CD_NM = '[' + objData.ITEM_CODE + ']' + objData.ITEM_NAME;
                        this.mstData.UOM = objData.UOM;
												this.mstData.WI_QTY = objData.BLA;
												this.mstData.CAVITY_QTY = objData.CAVITY_QTY;
												this.mstData.TLG_SA_SALEORDER_D_PK = objData.TLG_SA_SALEORDER_D_PK;
                        this.$refs.grdItem.getSelectRowsData().forEach(item => {
                            let _rowSoData = {
                                _rowstatus: 'i',
                                PK: 0,
                                TLG_SA_SALEORDER_D_PK: item.TLG_SA_SALEORDER_D_PK,
                                TLG_WI_PLAN_PK: this.mstData.PK,
                                WI_QTY: item.BLA,
                                ITEM_ETD: item.ITEM_ETD,
                                ORD_UOM: item.ORD_UOM,
                                PO_NO: item.PO_NO,
                                ORDER_DT: item.ORDER_DT,
                                PARTNER_NAME: item.PARTNER_NAME,
                                ITEM_CODE: item.ITEM_CODE,
                                ITEM_NAME: item.ITEM_NAME,
                            };
                            this.$refs.grdD1Data.addRowStruct(_rowSoData);
                        });
                        this.onGetRounting();
                        break;
                    case 'Multiple':
                        // this.$refs.grdItem.getSelectRowsData() 
                        this.$refs.grdItem.getSelectRowsData().forEach(item => {
                            let _rowSoData = {
                                _rowstatus: 'i',
                                PK: 0,
                                TLG_SA_SALEORDER_D_PK: item.TLG_SA_SALEORDER_D_PK,
                                TLG_WI_PLAN_PK: this.mstData.PK,
                                BLA: item.BLA,
                                ITEM_ETD: item.ITEM_ETD,
                                ORD_UOM: item.ORD_UOM,
                                PO_NO: item.PO_NO,
                                ORDER_DT: item.ORDER_DT,
                                PARTNER_NAME: item.PARTNER_NAME,
                                ITEM_CODE: item.ITEM_CODE,
                                ITEM_NAME: item.ITEM_NAME,
                                TLG_IT_ITEM_PK: item.TLG_IT_ITEM_PK
                            };
                            this.$refs.grdD1Data.addRowStruct(_rowSoData);
                        });
                        break;
                }

            }
            // console.log('[vng-154/dvg] > file: 4060101.vue > line 954 > callBackFreeItem > objData', objData);
            this.txtItemCD = "";
            this.txtItemNM = "";
            this._rowItem = {};
            this.txtOrderNo = "";
            this.txtDeliTo = "";
            this.dtOrderFrom = "";
            this.dtOrderTo = "";
            this.selFactory = "";
            this.selItemGroup = "";
            this.txtItemInfo = "";
            this.selHaveWi = 'ALL';
            this.selectModeGrid = "Single";
            this.l_tlg_it_item_pk = "";
            this.l_tlg_routin_wi = "";
            this.$refs.grdItem.setDataSource([]);
            this.dlgItemPop = false;
        },
        async onGetLineGroup() {
             const _dsoLineGroup = {
                 type: "list",
                 selpro: "LG_SEL_4060101_COMM_LINE_GROUP",
                 para: [this.mstData.TCO_COMPANY_PK, this.user.PK]
            };
            const _rtnLineGroup = await this._dsoCall(_dsoLineGroup, "select", false);
            if (_rtnLineGroup) {
                this.cboLineGroup = _rtnLineGroup;
            } else {
                this.cboLineGroup = [];
            }
        },
        async onGetLine() {
            // const _dsoLine = {
            //     type: "list",
            //     selpro: "LG_SEL_4060101_COMM_LINE",
            //     para: [this.mstData.TCO_COMPANY_PK, this.user.PK, this.mstData.TLG_PB_LINE_GROUP_PK]
            // };
            // const _rtnLine = await this._dsoCall(_dsoLine, "select", false);
            // if (_rtnLine) {
            //     this.cboLine = _rtnLine;
            // } else {
            //     this.cboLine = [];
            // }
        },
        async onGetWProcess() {
            // const _dsoWProcess = {
            //     type: "list",
            //     selpro: "LG_SEL_4060101_COMM_W_PROCESS",
            //     para: [this.mstData.TCO_COMPANY_PK, this.user.PK, this.mstData.TLG_PB_LINE_PK]
            // };
            // const _rtnWProcess = await this._dsoCall(_dsoWProcess, "select", false);
            // if (_rtnWProcess) {
            //     this.cboWProcess = _rtnWProcess;
            // } else {
            //     this.cboWProcess = [];
            // }
        },
        async onGetRounting(_obj = "0") {
            const _dsoRouting = {
                type: "list",
                selpro: "LG_SEL_4060101_COMM_ROUTING",
                para: [this.mstData.TCO_COMPANY_PK, this.user.PK, this.mstData.TLG_IT_ITEM_PK]
            };
            const _rtnRouting = await this._dsoCall(_dsoRouting, "select", false);
            this.cboRouting = _rtnRouting;
        },
        async onGetMWiPlan(_type) {
            const _dsoWiPlan = {
                type: "control",
                selpro: "LG_SEL_4060101_POP_01_NOCACHE",
                para: [this.mstData.PK],
            };
            // console.log('[vng-154/dvg] > file: 4060101.vue > line 870 > onGetMWiPlan > this.mstData.PK', this.mstData.PK);
            let _rtnWiPlan = await this._dsoCall(_dsoWiPlan, "select", false);
            if (_rtnWiPlan) {
                this.mstData = _rtnWiPlan;
                // console.log('[vng-154/dvg] > file: 4060101.vue > line 874 > onGetMWiPlan > this.mstData', this.mstData);
                this.dlgModify = true;
                setTimeout(() => {
                    this.$refs.grdD1Data.loadData();
                    this.$refs.grdD2Data.loadData();
                    this.$refs.grdD3Data.loadData();
                }, 2000);
            }
        },
        async onSetMWiPlan() {
            this.mstData.TCO_COMPANY_PK = this.mstData.TCO_COMPANY_PK == "" ? this.user.TCO_COMPANY_PK : this.mstData.TCO_COMPANY_PK;
            let _dsoSWiPlan = {
                type: "control",
                selpro: "LG_SEL_4060101_POP_01_NOCACHE",
                updpro: "LG_UPD_4060101_POP_M_01",
                para: [this.mstData.PK],
                elname: this.mstParamS,
                data: this.mstData
            };
            // console.log('[vng-154/dvg] > file: 4060101.vue > line 796 > onSetMWiPlan > _dsoSWiPlan', _dsoSWiPlan);
            let _rtnSWiPlan = await this._dsoCall(_dsoSWiPlan, "update", false);
            if (_rtnSWiPlan) {
                this.mstData = {
                    ..._rtnSWiPlan
                };

                if (this.actClick == 'POP_DEL') {

                    this.$refs.grdD1Data.getDataSource().forEach(item => {
                        item._rowstatus = 'd'
                    });
                    this.$refs.grdD2Data.getDataSource().forEach(item => {
                        item._rowstatus = 'd'
                    });
                    this.$refs.grdD3Data.getDataSource().forEach(item => {
                        item._rowstatus = 'd'
                    });
                    this.$refs.grdD1Data.saveData();
                    this.$refs.grdD2Data.saveData();
                    this.$refs.grdD3Data.saveData();
                    this.initMstData();

                } else {

                    this.$refs.grdD1Data.getDataSource().forEach(item => {
                        if (Number(item.PK) == 0) {
                            item._rowstatus = 'i'
                        }
                        if (Number(item.PK) != 0) {
                            item._rowstatus = 'u'
                        }
                        item.TLG_WI_PLAN_PK = this.mstData.PK;
                    });
                    this.$refs.grdD2Data.getDataSource().forEach(item => {
                        if (Number(item.PK) == 0) {
                            item._rowstatus = 'i'
                        }
                        if (Number(item.PK) != 0) {
                            item._rowstatus = 'u'
                        }
                        item.TLG_WI_PLAN_PK = this.mstData.PK;
                    });
                    // this.$refs.grdD3Data.getDataSource().forEach(item => {
                    //     if (Number(item.PK) == 0) {
                    //         item._rowstatus = 'i'
                    //     }
                    //     if (Number(item.PK) != 0) {
                    //         item._rowstatus = 'u'
                    //     }
                    //     item.TLG_WI_PLAN_PK = this.mstData.PK;
                    // });
                    this.$refs.grdD1Data.saveData();
                    this.$refs.grdD2Data.saveData();
                    this.$refs.grdD3Data.saveData();
                }
            }
        },
        async OnTopBar() {
            let _sp = "LG_SEL_4060101_DASHBOARD_01_NOCACHE";
            let _param = [this.selCompany, this.getToday];
            const dso = {
                type: 'control',
                selpro: _sp,
                para: _param
            }
            const result = await this._dsoCall(dso, 'select', false)
            if (result) {
                this.arrTopBar = result;
                // console.log('[vng-154/dvg] > file: 4060101.vue > line 323 > OnTopBar > this.arrTopBar', this.arrTopBar);
            }
        },
        onrtnConfirm() {
            switch (this.actClick) {
                case 'del':
                    this.$refs.grdData.deleteRows();
                    this.$refs.grdData.saveData();
                    this.OnTopBar()
                    break;
            }
        },
        /*[cell click][grd]*/
        onGrdCellClick(row) {
            if (row.data.PK && row.data.PK != undefined) {
                this._rowMData = row.data;
                this.mstData.PK = row.data.PK;
                // console.log('[vng-154/dvg] > file: 4060101.vue > line 927 > onGrdCellClick > this.mstData.PK', this.mstData.PK);
            }
        },
        onGrdItemCellClick(row) {
            if (row.data.PK && row.data.PK != undefined) {
                this._rowItem = row.data;
                // console.log('[vng-154/dvg] > file: 4060101.vue > line 1179 > onGrdItemCellClick > row.data', row.data);
            }
        },
        onGrdD2CellClick(row) {
            // console.log('[vng-154/dvg] > file: 4060101.vue > line 1445 > onGrdD2CellClick > row', row);
            if (row.data.PK && row.data.PK != undefined) {
                if (this.l_tlg_routin_wi != row.data.PK) {
                    this.l_tlg_routin_wi = row.data.PK;
                    this.$refs.grdD3Data.loadData();
                }
                // console.log('[vng-154/dvg] > file: 4060101.vue > line 1179 > onGrdItemCellClick > row.data', row.data);
            } else {
                this.showNotification("info", this.$t("pls_save_first"), "", 1000);
                return;
            }
        },
        checkUpdatedItem(item, colName) {
            // item.data.LOT_QTY, item.data.NET_QTY, item.data.BY_PROD_QTY, item.data.LOSS_RATE, item.data.NEED_QTY, item.data.CONS_QTY
            if (
                isNaN(item.data.NET_QTY) ||
                item.data.NET_QTY == null ||
                item.data.NET_QTY.length == 0
            ) {
                item.data.NET_QTY = 0;
            }
            if (
                isNaN(item.data.PROD_QTY) ||
                item.data.PROD_QTY == null ||
                item.data.PROD_QTY.length == 0
            ) {
                item.data.PROD_QTY = 0;
            }
            if (
                isNaN(item.data.LOSS_RATE) ||
                item.data.LOSS_RATE == null ||
                item.data.LOSS_RATE.length == 0
            ) {
                item.data.LOSS_RATE = 0;
            }
            item.data.NEED_QTY =
                parseFloat(item.data.NET_QTY) + parseFloat(item.data.PROD_QTY);
            item.data.CONS_QTY =
                parseFloat(item.data.NEED_QTY) +
                (parseFloat(item.data.NEED_QTY) * parseFloat(item.data.LOSS_RATE)) /
                100;

            // update total
            // setTimeout(() => {
            //     let totalNeedQty = 0;
            //     let totalConsQty = 0;
            //     const arr = this.$refs.grdMaterial.getDataSource();
            //     arr.forEach((ee1) => {
            //         totalNeedQty += parseFloat(ee1.NEED_QTY);
            //         totalConsQty += parseFloat(ee1.CONS_QTY);
            //     });
            //     this.txtTotalNeedQty = totalNeedQty.toFixed(4);
            //     this.txtTotalConsQty = totalConsQty.toFixed(4);
            // }, 100);
        },
        onGrdD3CellClick(_event) {
            // console.log('[vng-154/dvg] > file: 4060101.vue > line 1445 > onGrdD2CellClick > row', row);
            if (_event.data != undefined) {
                switch (_event.column.dataField) {
                    case "LOT_NO":
                        this.l_pk = _event.data.PK;
                        this.txtBomItemPk = _event.data.ITEM_PK;
                        this.dlgStockInLot = true;
                        break;
                }

            }
        }
        /*===[B]][event grid]==============*/
    }
};
</script>
<!--===[E][script]============================================================== [E][script] ===========================================================[E][script]===-->
<!--=================================================================
[Form info: 4060101 WI V3]
[crate][vng-154/dvg 2022.07.08] 
*********************Modify info********************** 

******************************************************
Notes: 
KPX WI - Lot No Rule : YYMM + ‘ProcessingType’ + Seq 3digit
Processing Type 0 : New, 1 : Rework, 2 : Blending
Ex : 22052001 
Ở VN chỉ có Blending nên dùng 2: Blending
=====================================================================-->
