<!-- ================================================================= BEGIN DESIGN LAYOUT======================================================================================= -->
<template>
<v-container fluid class="pa-0" v-resize="onResize">
    <v-row no-gutters class=" pl-2 pt-2">
        <v-col cols="12">
            <v-card>
                <v-row no-gutters>
                    <v-col cols="3" class="pl-5  pt-3 pb-3">
                        <v-select dense outlined hide-details item-value="PK" item-text="TEXT" :label="$t('company')" :items="cbo_Company" v-model="sel_Company" @change="changeCompany"></v-select>
                    </v-col>
                    <v-col cols="1" class="pl-5 pt-3 pb-3">
                        <date-control type='months' @returnValue="return_month"></date-control>
                    </v-col>
                    <v-col cols="2" class="pl-5 pt-3 pb-3">
                        <v-select dense outlined hide-details item-value="PK" item-text="NAME" :label="$t('wh_name')" :items="cbo_WH" v-model="sel_WH"></v-select>
                    </v-col>
                    <v-col cols="3" class="pl-5 pt-3 pb-3">
                        <BaseInput :label="$t('item')" v-model="txt_item_nm" :placeholder="$t('doubleclick_to_get_data')" @dblClick="openItemInfoDialog">
                            <template v-slot:append>
                                <v-tooltip bottom>
                                    <template v-slot:activator="{ on }">
                                        <v-icon v-on="on" :color="currentTheme" @click="openItemInfoDialog">mdi-window-restore</v-icon>
                                    </template>
                                    <span>{{ $t('show_account') }}</span>
                                </v-tooltip>
                                <v-tooltip bottom>
                                    <template v-slot:activator="{ on }">
                                        <v-icon v-on="on" :color="currentTheme" @click="onClearItem">mdi-eraser</v-icon>
                                    </template>
                                    <span>{{ $t('reset') }}</span>
                                </v-tooltip>
                            </template>
                        </BaseInput>
                        <!-- <v-text-field  dense outlined :readonly="true" hide-details validate-on-blur  
                                :rules="validationRule.require" :label="$t('item')" v-model="txt_item_nm" >
                                <template v-slot:append>
                                    <v-tooltip bottom>
                                        <template v-slot:activator="{ on }">
                                        <v-icon v-on="on"  :color="currentTheme" @click="OnGetItem()">mdi-window-restore</v-icon>
                                        </template> 
                                    </v-tooltip>
                                    <v-tooltip bottom>
                                        <template v-slot:activator="{ on }">
                                        <v-icon v-on="on"  :color="currentTheme" @click="txt_item_pk = '', txt_item_nm = '', txt_item_cd = ''">mdi-eraser</v-icon>
                                        </template> 
                                    </v-tooltip>
                                </template> 
                            </v-text-field> -->
                    </v-col>
                    <v-col cols="2" class="pl-5 pt-5 pb-3">
                        <div class="d-flex">
                            <BaseButton icon_type="search" :btn_text="$t('search_item')" @onclick="getGridItem()" />
                            <BaseButton color="primary" icon_type="process" :btn_text="$t('update_price')" @onclick="OnUpdatePrice('UPD_PRICE')" />
                        </div>
                    </v-col>
                </v-row>
                <v-row dense no-gutters>
                    <v-col cols="3" class="pl-5  pt-3 pb-3">
                        <v-select dense outlined hide-details item-value="PK" item-text="TEXT" :label="$t('biz_place')" :items="bizPlaceList" v-model="lstBizPlace"></v-select>
                    </v-col>
                </v-row>
            </v-card>
        </v-col>
    </v-row>
    <v-row no-gutters>
        <v-col cols="4" class="pt-2">
            <DxDataGrid ref="grid_data_account" :data-source="dxg_data_left" :height="limitHeight" key-expr="PK" :onRowClick="onRowClickGridAccount" @selection-changed="onSelectionChanged" :allow-column-resizing="true" :cache-enabled="false" :column-auto-width="$vuetify.breakpoint.smAndDown" column-resizing-mode="widget" :hoverStateEnabled="true" :no-data-text="$t('no_data')" :selection="{ mode: 'multiple' }" :show-borders="true" :show-column-lines="true" :show-row-lines="true">
                <DxColumn data-field="AC_CD" :caption="$t('account_cd')" width="200"></DxColumn>
                <DxColumn data-field="AC_NM" :caption="$t('account_name')"></DxColumn>

                <DxEditing mode="cell" start-edit-action="Click" :allow-updating="false" />
                <DxPaging v-if="dxg_data_left.length < 500" :page-size="dxg_data_left.length" />
                <DxScrolling v-else mode="infinite" />
            </DxDataGrid>
        </v-col>
        <v-col cols="8" class="pl-5 pt-2">
            <DxDataGrid ref="grid_data_item" :data-source="dxg_data_right" :height="limitHeight" :allow-column-resizing="true" :cache-enabled="false" :column-auto-width="$vuetify.breakpoint.smAndDown" column-resizing-mode="widget" :hoverStateEnabled="true" :no-data-text="$t('no_data')" :selection="{ mode: 'single' }" :show-borders="true" :show-column-lines="true" :show-row-lines="true">
                <DxColumn data-field="STD_YM" :caption="$t('month')"></DxColumn>
                <DxColumn data-field="AC_CD" :caption="$t('account_cd')"></DxColumn>
                <DxColumn data-field="AC_NM" :caption="$t('account_name')"></DxColumn>
                <DxColumn data-field="ITEM_CD" :caption="$t('item_code')"></DxColumn>
                <DxColumn data-field="ITEM_NM" :caption="$t('item_name')"></DxColumn>
                <DxColumn data-field="ITEM_UOM" :caption="$t('uom')"></DxColumn>
                <DxColumn data-field="CCY" :caption="$t('ccy')"></DxColumn>
                <DxColumn data-field="TAKEOUT_FUP" :caption="$t('trans_price')" :customizeText="_format2_amt"></DxColumn>
                <DxColumn data-field="TAKEOUT_UP" :caption="$t('book_price')" :customizeText="_format_amt"></DxColumn>
                <DxColumn data-field="WH_NAME" :caption="$t('wh_name')"></DxColumn>
                <DxEditing mode="cell" start-edit-action="Click" :allow-updating="false" />
                <DxPaging v-if="dxg_data_right.length < 500" :page-size="dxg_data_right.length" />
                <DxScrolling v-else mode="infinite" />
            </DxDataGrid>
        </v-col>
    </v-row>
    <alert-dialog ref="alertDialog"></alert-dialog>
    <!-- <dynamic-dialog ref="refItem" 
            :companyPK="Number(sel_Company)" :header="dynamicHeader"    :codeLabel="codeLabel"
            :nameLabel="nameLabel"   :dialogTitle="dialogTitle" :procedure="procedure"
            :moreParas="moreParas"   :autoSearch="autoSearch"
            @returnData="callBackItemDialog"
        ></dynamic-dialog>    -->
    <confirm-dialog ref="dlg_Upd" @onConfirm="On_CallBack_Data(...arguments, 'UPD_PRICE')"></confirm-dialog>
    <item-acc-group-dialog ref="itemInfoDialog" @returnGrpItemInfo="mappingItem"></item-acc-group-dialog>
</v-container>
</template>

<!-- ================================================================= END DESIGN LAYOUT & BEGIN SCRIPT ========================================================================= --> 

<script>
/*==================================================================== BEGIN IMPORT COMPONENT ======================================================================================*/
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import AlertDialog from "@/components/dialog/AlertDialog";
import DatePicker from '@/components/control/DatePicker';
import DateControl from '@/components/control/DateControl';
import NumberControl from '@/components/control/NumberControl.vue';
import DynamicDialog from "@/components/dialog/DynamicDialog";
import AccountDialog from "@/components/dialog/AccountDialog";
import listToTree from "list-to-tree-lite"
/*==================================================================== END IMPORT COMPONENT & BEGIN export default==================================================================*/
export default {
    /*############### DEFAULT #######################*/
    layout: "default",
    middleware: "user",
    /*############### components ####################*/
    components: {
        ConfirmDialog,
        AlertDialog,
        DatePicker,
        DateControl,
        NumberControl,
        DynamicDialog,
        AccountDialog,
        ItemAccGroupDialog: () => import("@/components/dialog/ItemAccGroupDialog"),
    },
    /*############### data ##########################*/
    data: () =>
        ({
            cbo_Company: [],
            sel_Company: "",
            cbo_WH: [],
            sel_WH: "",
            dxg_data_left: [],
            dxg_data_right: [],
            txt_item_nm: "",
            txt_item_cd: "",
            txt_item_pk: "",
            txt_account_pk: "",
            dt_month: "",
            data_row_account: [],

            dynamicHeader: [],
            codeLabel: "",
            nameLabel: "",
            dialogTitle: "",
            procedure: "",
            moreParas: null,
            autoSearch: false,
            action_dlg_acc: "AC1",

            bizPlaceList: [],
            lstBizPlace: "",

        }),
    /*############### created #######################*/
    created() {
        this.getCompanyList();

    },
    /*############### watch ######################*/
    watch: {
        sel_Company(val) {
            if (val) {
                this.getWH();
                this.getGridAccount()
            }
        }
    },
    /*############### computed ######################*/
    computed: {
        user() {
            return this.$store.getters["auth/user"]
        },
        limitHeight() {
            return this.windowHeight - 180
        },
    },
    /*############### mounted #######################*/
    mounted() {
        this.sel_Company = this.user.TCO_COMPANY_PK;
    },
    /*############### methods #######################*/
    methods: {
        async getCompanyList() {
            const dso = {
                type: "list",
                selpro: "sys_sel_list_company",
                para: [this.user.PK]
            };
            const result = await this._dsoCall(dso, "select", false);
            if (result) {
                this.cbo_Company = result;
            } else {
                this.cbo_Company = [];
            }

            const dso_bizplace_list = {
                type: 'list',
                selpro: 'SYS_SEL_BIZ_PLACE_V2',
                para: [this.sel_Company, this.user.PK]
            }
            this.bizPlaceList = await this._dsoCall(dso_bizplace_list, 'select', false)
            if (this.bizPlaceList.length > 0) {
                this.lstBizPlace = this.bizPlaceList[0].PK;
            };
        },
        async changeCompany() {
            const dso_bizplace_list = {
                type: 'list',
                selpro: 'SYS_SEL_BIZ_PLACE_V2',
                para: [this.sel_Company, this.user.PK]
            }
            this.bizPlaceList = await this._dsoCall(dso_bizplace_list, 'select', false)
            if (this.bizPlaceList.length > 0) {
                this.lstBizPlace = this.bizPlaceList[0].PK;
            } else {
                this.lstBizPlace = [];
            }
        },
        async getWH() {
            const dso = {
                type: "list",
                selpro: "ACNT_SP_SEL_WH",
                para: [this.sel_Company]
            };
            const result = await this._dsoCall(dso, "select", false);
            var add_result = {
                PK: "",
                NAME: this.$t("select_all")
            };
            if (result) {
                result.push(add_result);
                this.cbo_WH = result;
                this.sel_WH = "";
            } else {
                this.cbo_WH = add_result;
            }

        },
        return_month(val) {
            this.dt_month = val;
            // this.getGridItem();
        },
        async getGridAccount() {
            const dso = {
                type: 'grid',
                selpro: "AC_SEL_6085040_ACCOUNT",
                para: [this.sel_Company]
            }
            const result = await this._dsoCall(dso, 'select', false);
            if (result) {
                this.dxg_data_left = result;
            } else {
                this.dxg_data_left = [];
            }
        },
        async getGridItem() {

            /* if(this.txt_account_pk == "" || this.txt_account_pk == null || this.txt_account_pk == 0)
             {
                      this.$refs.alertDialog.showAlert("warning", "Warning", "PLEASE_CHOOSE_1_ACCOUNT_TO_SEARCH_ITEM" );
                      return;
             }*/
            if (this.data_row_account.length == 0) {
                //this.$refs.alertDialog.showAlert("warning", "Warning", "PLEASE_CHOOSE_1_ACCOUNT_TO_SEARCH_ITEM" );
                this.showNotification("warning", "warning", "PLEASE_CHOOSE_1_ACCOUNT_TO_SEARCH_ITEM");
                return;
            }
            const dso = {
                type: 'grid',
                selpro: "AC_SEL_6085040_IDGRD",
                para: [this.sel_Company, this.dt_month, this.data_row_account[0].ACCOUNT_PK, this.txt_item_pk, this.sel_WH, this.lstBizPlace]
            }
            const result = await this._dsoCall(dso, 'select', false);
            if (result) {
                this.dxg_data_right = result;
            } else {
                this.dxg_data_right = [];
            }
        },
        onRowClickGridAccount(row) {
            //console.log(row)
            if (row.rowIndex > -1 && row.rowType == "data") {
                this.txt_account_pk = row.data.PK;
                this.getGridItem();
            }
        },
        async On_CallBack_Data(rtnMess, confirmYN, type) {
            switch (type) {
                case "UPD_PRICE":
                    if (confirmYN == true) {
                        var result;
                        var list_acc_upd = [];
                        for (let e = 0; e < this.dxg_data_left.length; e++) {
                            const item = this.dxg_data_left[e];
                            var l_accpk = item.PK;
                            var l_stt = item.STT;
                            console.log(l_stt);
                            const dso = {
                                type: "process",
                                updpro: "AC_UPD_6085040_AVG_UPRICE",
                                para: [this.sel_Company, item.PK, this.dt_month, this.lstBizPlace]
                            };
                            result = await this._dsoCall(dso, "process", false);
                            if (result) {
                                this.$refs.grid_data_account.instance.deselectRows(l_accpk);
                            }
                        }
                        this.showNotification("success", this.$t("finish!"), "", 1000);
                        //this.$refs.grid_data_account.instance.deselectAll(); 
                    }
                    /*   this.data_row_account.forEach(e => {
                        });*/

                    /* if(list_acc_upd.length == 0)
                        {
                            this.$refs.alertDialog.showAlert("warning", "Warning", "PLEASE_CHOOSE_ACCOUNT_TO_UPDATE" );
                            return;
                        }

                        var color_msg = result[0].STATUS == 'E'? "warning":"success";
                        this.showNotification(  color_msg,  this.$t(result[0].ERROR_ID) +": "+ result[0].ERROR_NAME, "", 5000 );  */
                    else {
                        return;
                    }
                    break;
            }
        },
        async OnUpdatePrice() {
            this.$refs.dlg_Upd.showConfirm(this.$t("do_you_want_to_make_slip"));
        },
        onSelectionChanged(data) {
            this.data_row_account = data.selectedRowsData;
        },
        openItemInfoDialog() {
            this.$refs.itemInfoDialog.dialogIsShow = true;
        },
        mappingItem(item) {
            //console.log(item);
            this.txt_item_pk = item.PK;
            this.txt_item_nm = item.ITEM_CODE + " - " + item.ITEM_NAME;
            this.txt_item_cd = item.ITEM_CODE;
        },
        onClearItem() {
            this.txt_item_pk = '';
            this.txt_item_nm = '';
            this.txt_item_cd = '';
        },
        // callBackItemDialog(item) 
        // {
        //     //console.log(item);
        //     this.txt_item_pk = item.PK;
        //     this.txt_item_nm = item.ITEM_CODE+" - "+item.ITEM_NAME;
        //     this.txt_item_cd = item.ITEM_CODE;
        // },
        // OnGetItem() 
        // { 
        //     var header = 
        //             [
        //                 {
        //                     dataField: "ITEM_CODE",
        //                     caption: this.$t("item_code")
        //                 },
        //                 {
        //                     dataField: "ITEM_NAME",
        //                     caption: this.$t("item_name")
        //                 },
        //                 {
        //                     dataField: "GRP_NM",
        //                     caption: this.$t("group_name")
        //                 },
        //                 {
        //                     dataField: "UOM",
        //                     caption: this.$t("uom")
        //                 },
        //                 {
        //                     dataField: "UNIT_PRICE",
        //                     caption: this.$t("unit_price")
        //                 },
        //                 {
        //                     dataField: "DESCRIPTION",
        //                     caption: this.$t("description")
        //                 } 
        //             ];
        //     this.dialogTitle = this.$t("item_list");
        //     this.codeLabel = this.$t("item_code");
        //     this.nameLabel = this.$t("item_name");
        //     this.dynamicHeader = header;
        //     this.procedure = "AC_SEL_GET_ONE_ITEM_POPUP";
        //     this.autoSearch = false;
        //     this.$refs.refItem.dialogIsShow = true;
        // },
        _format_amt({
            value
        }) {
            return `${this._formatNumber(value, 0)}`;
        },
        _format2_amt({
            value
        }) {
            return `${this._formatNumber(value, 2)}`;
        },
    }
};
/*==================================================================== END export default  ========================================================================================*/
</script>
<!-- ================================================================= END SCRIPT  ============================================================================================== -->
