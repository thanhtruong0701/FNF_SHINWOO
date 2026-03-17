<template>
<v-container fluid class="pa-0">
    <v-row no-gutters>
        <v-col cols="4" class="pr-5">
            <!--Phần ListView-->
            <v-row justify="center" dense>
                <v-col cols="12">
                    <v-card outlined tile>
                        <v-container fluid class="py-0">
                            <v-row justify="end" dense>
                                <v-col cols="8">
                                    <BaseInput outlined :label="$t('itemname', '6015020')" v-model="itemName"/>
                                    <!-- <v-text-field clearable dense :hide-details="true" outlined :label="$t('itemname', '6015020')" v-model="itemName"></v-text-field> -->
                                </v-col>
                                <v-col cols="4" class="pl-5" >
                                    <div class="d-flex justify-end">  
                                        <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onSearchMaster" :disabled="isProcessing" />
                                    </div>
                                </v-col>
                                <!-- <v-col cols="10" class="text-right">
                                    <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="onSearchMaster">
                                        <v-icon>mdi-magnify</v-icon>
                                    </v-btn>
                                </v-col> -->
                            </v-row>
                        </v-container>
                    </v-card>
                </v-col>
            </v-row>
            <!-- DxGrid Master -->
            <v-row justify="center" dense>
                <v-col cols="12" class="py-0">
                    <v-card outlined tile v-resize="onResize">
                        <DataGridView
                        ref="gridMaster"
                        :max_height="this.windowHeight - 350"
                        :header="[
                            {
                                dataField: 'ORD',
                                caption: this.$t('ord_number'),
                                allowEditing: false
                            }, 
                            {
                                dataField: 'ITEM_NM',
                                caption: this.$t('itemname_eng'),
                                allowEditing: false
                            }, 
                            {
                                dataField: 'ITEM_LNM',
                                caption: this.$t('itemname_local'),
                                allowEditing: false
                            }
                        ]" 
                        sel_procedure="ac_sel_6015020_itementry"
                        :filter_paras="[
                            this.itemName
                        ]"
                        select_mode="MultipleHideBox"
                        :auto_load="false"
                        @is_process="isProcessing = $event"
                        @onSelectionChanged="onSelectionMaster"
                        @cellClickData="onCellClickGridLeft"
                    />
                        <!-- <DxDataGrid ref="gridMaster" column-resizing-mode="widget" :allow-column-resizing="true" :column-auto-width="true" :show-borders="true" :show-row-lines="true" :show-column-lines="true" :hoverStateEnabled="true" :selection="{ mode: 'single' }" :focused-row-enabled="true" :height="limitHeight" :data-source="listItemEntry" key-expr="PK" @selection-changed="onSelectionMaster">
                            <DxColumn data-field="ORD" :caption="$t('ord_number')"></DxColumn>
                            <DxColumn data-field="ITEM_NM" :caption="$t('itemname_eng')"></DxColumn>
                            <DxColumn data-field="ITEM_LNM" :caption="$t('itemname_local')" class=""></DxColumn>

                            <DxScrolling mode="infinite" />
                        </DxDataGrid> -->
                    </v-card>
                </v-col>
            </v-row>
        </v-col>
        <v-col cols="8" class="pa-5">
            <v-row justify="start">
                <v-col cols="12">
                    <v-container fluid class="py-0">
                        <v-row justify="end" dense>
                            <v-col cols="12" class="pl-5" >
                                <div class="d-flex justify-end">  
                                    <BaseButton icon_type="add_new" :btn_text="$t('addnew')" :disabled="false" @onclick="onClickButton('btnAddNew')"/> 
                                    <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="false"  @onclick="onClickButton('btnSave')"/>                                                                           
                                    <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="false"  @onclick="onClickButton('btnDelete')"/> 
                                </div>
                            </v-col>
                            <!-- <v-col md="3" cols="12">
                                <v-btn icon tile color="success" :disabled="isProcessing" @click="onAddItemEntry">
                                    <v-icon>mdi-plus-thick</v-icon>
                                </v-btn>
                                <v-btn icon depressed tile color="error" :disabled="isProcessing" @click="openDeleteDialog">
                                    <v-icon>{{ selectionMode === 'none' ? 'mdi-delete-outline' : 'mdi-delete-empty' }}</v-icon>
                                </v-btn>
                                <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="onSaveItemEntry">
                                    <v-icon>mdi-content-save</v-icon>
                                </v-btn>
                            </v-col> -->
                        </v-row>
                    </v-container>
                </v-col>
            </v-row>
            <v-row  no-gutters>  
                <v-col cols="2" class="pl-5">
                    <BaseInput :label="$t('ord_number')" v-model="mstData.ORD" outlined @change="onEditDetail"/>
                    <!-- <v-text-field type="number" v-model="orderedNumber" :label="$t('ord_number')" @change="onEditDetail"></v-text-field> -->
                </v-col> 
                <v-col cols="5" class="pl-3">
                    <BaseInput :label="$t('itemname_eng')" v-model="mstData.ITEM_NM" outlined @change="onEditItemName" />
                    <!-- <v-text-field :clearable="!engNameEditYesNo" v-model="itemNameEng" :rules="rules.required" :label="$t('itemname_eng')" :hide-details="false" :error-messages="errorItemNMEng" @change="onEditItemName"></v-text-field> -->
                </v-col> 
                <v-col cols="5" class="pl-3 pr-15">
                        <BaseInput :label="$t('itemname_local')" v-model="mstData.ITEM_LNM" outlined @change="onEditITEM_LNM" />
                        <!-- <v-text-field clearable :hide-details="true" v-model="itemNameLocal" :label="$t('itemname_local')" @change="onEditITEM_LNM"></v-text-field> -->
                 </v-col> 
            </v-row> 
            <v-row  no-gutters class="pt-5">  
                <v-col cols="4" class="pl-5">
                    <BaseSelect :label="$t('ac_inputtype')" v-model="mstData.IN_TYPE" outlined :lstData="listInputType" item-value="CODE" item-text="NAME" @change="onSelectINTYPE"/>
                    <!-- <v-select :hide-details="false" v-model="selectedInputType" :items="listInputType" item-value="CODE" item-text="NAME" :label="$t('ac_inputtype')" :error-messages="errorIN_TYPE" @change="onSelectINTYPE"></v-select> -->
                </v-col>
                <v-col cols="4" class="pl-3">
                    <BaseSelect :label="$t('ac_datatype')" v-model="mstData.DATA_TYPE" outlined :lstData="listDataType" item-value="CODE" item-text="NAME" @change="onSelectDataType"/>
                    <!-- <v-select v-model="selectedDataType" :items="listDataType" item-value="CODE" item-text="NAME" :label="$t('ac_datatype')" :hide-details="false" :error-messages="errorDATA_TYPE" @change="onSelectDataType"></v-select> -->
                </v-col> 
                <v-col cols="4" class="pl-3 pr-15">
                    <BaseSelect :label="$t('ac_itemtype')" v-model="mstData.ITEM_TYPE" outlined :lstData="listItemType" item-value="CODE" item-text="NAME" @change="onSelectItemType"/>
                    <!-- <v-select :hide-details="false" v-model="selectedItemType" :items="listItemType" item-value="CODE" item-text="NAME" :label="$t('ac_itemtype')" :error-messages="errorITEM_TYPE" @change="onSelectItemType"></v-select> -->
                </v-col>  
            </v-row> 
            <v-row justify="center">
                <v-col cols="12">
                    <div>
                        <v-radio-group v-model="mstData.ITEMEDIT_YN" :label="$t('edit_yn')" :row="true" :hide-details="false" @change="onEditDetail">
                            <v-radio label="Yes" value="Y"></v-radio>
                            <v-radio label="No" value="N"></v-radio>
                        </v-radio-group>
                        <v-textarea :hide-details="false" name="input-7-1" :label="$t('sql_text')" v-model="mstData.SQL_TEXT" filled :rows="3" @change="onEditDetail" :readonly="mstData.SQL_TEXT==='Y' ? false : true"></v-textarea>
                    </div>
                </v-col>
            </v-row>
            <v-row no-gutters>
                <v-col cols="5" class="pl-5">
                    <v-radio-group v-model="mstData.EXPITEM_YN" :label="$t('printout_yn')" :hide-details="true" :row="true" @change="onEditDetail">
                        <v-radio label="Yes" value="Y"></v-radio>
                        <v-radio label="No" value="N"></v-radio>
                    </v-radio-group>
                </v-col> 
                <v-col cols="5" class="pl-5">
                    <v-radio-group v-model="mstData.AUTOPOST_YN" :label="$t('show_yn')" :row="true" :hide-details="true" @change="onEditDetail">
                        <v-radio label="Yes" value="Y"></v-radio>
                        <v-radio label="No" value="N"></v-radio>
                    </v-radio-group>
                </v-col> 
            </v-row>
        </v-col>
    </v-row>
    <!-- <delete-dialog ref="deleteDialog" :deleteProps="deleteProps" @returnDeletedItem="removeDeletedItem"></delete-dialog> -->
    <confirm-dialog ref="refConfirmDialog"  @onConfirm="confirmMaster"></confirm-dialog>
</v-container>
</template>

<script>
import ConfirmDialog    from "@/components/dialog/ConfirmDialog";  
import CellGridCheckbox from "@/components/table/CellGridCheckbox";
import DeleteDialog from "@/components/dialog/DeleteDialog";
import moment from "moment";

export default {
    layout: "default",
    middleware: "user",

    components: {
        CellGridCheckbox,
        DeleteDialog,
        ConfirmDialog
    },

    data: () => ({

        isProcessing: false,
        // Searched keyword for Master
        itemName: "",

        //Data Source for combo box
        listInputType: [],
        listItemType: [],
        listDataType: [],

        //Data Source for Data Table
        listItemEntry: [],

        // Models for Detailed Form
        ItemEntry: {
            ORD: '',
            ITEM_NM: '',
            ITEM_LNM: '',
            INPUT_TYPE: null,
            ITEM_TYPE: null,
            DATA_TYPE: null,
            EDIT_YN: 'N',
            SQL_TEXT: '',
            DESCRIPTION: '',
            PRINT_YN: 'N',
            SHOW_YN: 'N',
            _rowstatus: ''
        },

        // orderedNumber: 0,
        // itemNameEng: "",
        // itemNameLocal: "",
        // selectedInputType: "",
        // selectedItemType: "",
        // selectedDataType: "",
        // checkedEditYesNo: "",
        // inputSqlText: "",
        // itemDescription: "",
        // checkedPrintOut: "",
        // checkedShow: "",
        _rowstatus: "",

        //Item Name state
        //engNameEditYesNo: true,
        engNameError: true,

        // selected Row
        selectedMasterKey: "",
        selectedRow: [],

        //selection mode of grid master
        selectionMode: '',

        //error Messages on fields
        errorIN_TYPE: '',
        errorITEM_TYPE: '',
        errorDATA_TYPE: '',
        errorItemNMEng: '',
        chkDuplicate: 0,

        mstData: {},
        mstParas:[],

        //Delete Dialog
        deleteProps: [],

    }),

    created() {
        this.initPara();
        this.initMasterData();
    },

    computed: {
        getUser: function () {
            return this.$store.getters["auth/user"];
        },

        limitHeight() {
            return this.windowHeight - 210;
        },
        rules() {
            return {
                required: [
                    v => !!v || this.$t('please_fill_in_this_field', 'common')
                ],
            }

        },
        errorMessage() {
            return {
                IN_TYPE: [this.$t('please_select_a_value', 'common')],
                ITEMTYPE: [this.$t('please_select_a_value', 'common')],
                DATATYPE: [this.$t('please_select_a_value', 'common')],
                ITEM_NM: [this.$t('dup_val', 'common')],
            }
        },

    },

    mounted() {

        this.getListInputType("ACAB0050", "");

        this.getListInputType("ACAB0180", "01");

        this.getListInputType("ACAB0190", "");

        this.mstData.IN_TYPE = 'C'
        this.mstData.ITEM_TYPE = this.listItemType.length ? this.listItemType[0].CODE : ''
        this.mstData.DATA_TYPE = 'C'

        // this.selectedInputType = 'C'
        // this.selectedItemType = this.listItemType.length ? this.listItemType[0].CODE : ''
        // this.selectedDataType = 'C'

    },

    methods: {

        onEditDetail() {
            if (!this.selectedRow._rowstatus) {
                this.selectedRow._rowstatus = "u"
            } else if (this.selectedRow._rowstatus === "") {
                this.selectedRow._rowstatus = "u"
            }

        },

        // onValidationData() {

        //     if (!this.selectedInputType) {
        //         this.errorIN_TYPE = this.errorMessage.IN_TYPE
        //         return false
        //     } else if (!this.selectedItemType) {
        //         this.errorITEM_TYPE = this.errorMessage.ITEMTYPE
        //         return false
        //     } else if (!this.selectedDataType) {
        //         this.errorDATA_TYPE = this.errorMessage.DATATYPE
        //         return false
        //     }
        //     return true
        // },

        // onSaveItemEntry() {

        //     const bla = this.onValidationData()

        //     if (bla) {
        //         this.save()
        //     }

        // },

        onSelectINTYPE() {
            this.errorIN_TYPE = ""

            if (!this.selectedRow._rowstatus) {
                this.selectedRow._rowstatus = "u"
            } else if (this.selectedRow._rowstatus === "") {
                this.selectedRow._rowstatus = "u"
            }

        },

        onSelectItemType() {
            this.errorITEM_TYPE = ""

            if (!this.selectedRow._rowstatus) {
                this.selectedRow._rowstatus = "u"
            } else if (this.selectedRow._rowstatus === "") {
                this.selectedRow._rowstatus = "u"
            }

        },

        onSelectDataType() {
            this.errorDATA_TYPE = ""

            if (!this.selectedRow._rowstatus) {
                this.selectedRow._rowstatus = "u"
            } else if (this.selectedRow._rowstatus === "") {
                this.selectedRow._rowstatus = "u"
            }

        },

        onEditItemName(data) {
            if (!this.selectedRow._rowstatus) {
                this.selectedRow._rowstatus = "u"
            } else if (this.selectedRow._rowstatus === "") {
                this.selectedRow._rowstatus = "u"
            }

            if (data) {
                this.itemNameEng = data.toUpperCase()
            }

            this.errorItemNMEng = ""

        },

        onEditITEM_LNM(data) {
            if (!this.selectedRow._rowstatus) {
                this.selectedRow._rowstatus = "u"
            } else if (this.selectedRow._rowstatus === "") {
                this.selectedRow._rowstatus = "u"
            }

        },

        onSearchMaster() {
            this.getListItemEntry();
        },
        onSelectionMaster(data) {
            console.log(data);
            //this.engNameEditYesNo = true
            this.selectedMasterKey = data.selectedRowKeys;

            //this.getDetailsByItemPK(this.selectedMasterKey)

        },
         async onClickButton(obj){
                switch(obj){
                case 'btnAddNew':
                    this.initMasterData();
                break;
                case 'btnSave':
                    if (this.mstData._rowstatus != "i" && this.mstData._rowstatus != "d") {
                            this.mstData._rowstatus = "u";
                        }
                        const dso = {
                            type: "control",
                            selpro: "ac_sel_6015020_detail_itemnm",
                            updpro: "ac_upd_6015020_detail_itemnm",
                            para: [this.mstData.PK],
                            elname: this.mstParas,
                            data: this.mstData,
                        };
                    let row = await this._dsoCall(dso, "update", true);
                    if (row) {
                        this.mstData = { ...row };
                    }
                break;
                case'btnDelete':
                    this.$refs.refConfirmDialog.showConfirm(this.$t("do_you_want_delete_this_slip"));
                break;
            }
        },
        async confirmMaster(){
            this.mstData._rowstatus = "d";
                const dso = {
                        type: "control",
                        selpro: "ac_sel_6015020_detail_itemnm",
                        updpro: "ac_upd_6015020_detail_itemnm",
                        para: [this.mstData.PK],
                        elname: this.mstParas,
                        data: this.mstData,
                };
                let row = await this._dsoCall(dso, "update", false);
                this.initMasterData();
                await this.$refs.gridMaster.loadData();
        },
        // ComboBox data
        async getListInputType(p_grpID, p_case) {

            const result = await this._getCommonCode(p_grpID, '');
            //   const dso = {
            //    type: "list",
            //    selpro: "sys_sel_syco001_common_code",
            //    para: ["1", "ALL", "", p_grpID]
            //  };
            //  const result = await this._dsoCall(dso, "select", false); 

            if (result) {

                if (p_grpID == "ACAB0050") {
                    //const dataLisit = result;

                    this.listInputType = result;

                } else if (p_grpID == "ACAB0180")
                    this.listItemType = result;
                else if (p_grpID == "ACAB0190")
                    this.listDataType = result;
            } else {

                if (p_grpID == "ACAB0050")
                    this.listInputType = [];
                else if (p_grpID == "ACAB0180")
                    this.listItemType = [];
                else if (p_grpID == "ACAB0190")
                    this.listDataType = [];
            }

        },
        
        //Grid Master
        async getListItemEntry() {
            this.$refs.gridMaster.loadData();
            // let p_itemName = this.itemName ? this.itemName : ""

            // const dso = {
            //     type: "list",
            //     selpro: "ac_sel_6015020_itementry",
            //     para: [p_itemName]
            // };
            // const result = await this._dsoCall(dso, "select", false);

            // if (result) {
            //     this.listItemEntry = result;
            // } else {

            //     this.listItemEntry = [];
            // }
        },
        async onCellClickGridLeft(item) {
            await this.getDetailsByItemPK(item.PK);
        },
        // Get thong tin chi tiet
        async getDetailsByItemPK(_para) {
            const dso = {
                    type: "control",
                    selpro: "AC_SEL_6015020_DETAIL_ITEMNM",
                    para: [_para],
                };
                let row = await this._dsoCall(dso, "select", false);
                if (row) {
                    this.mstData = { ...row };
                }
            // const dso = {
            //     type: "list",
            //     selpro: "AC_SEL_6015020_DETAIL_ITEMNM",
            //     para: [_para]
            // };
            // const result = await this._dsoCall(dso, "select", false);
            // if (result) {
            //     const data = result[0]
            //     //console.log(data)
            //     this.FillDetailFields(data)
            // } else {

            //     this.FillDetailFields(null)
            // }

        },
      
        // Kiem tra duplicate
        async CheckDuplicateAndSave(para) {
            const dso = {
                type: "list",
                selpro: "sp_pro_6015020_item_duplicate",
                para: [para]
            };
            const result = await this._dsoCall(dso, "select", false);
            this.errorItemNMEng = ''
            if (result) {
                const data = result[0]
                if (data.ERRCODE === 'dup_val') {
                    this.errorItemNMEng = this.errorMessage.ITEM_NM
                    alert(data.ERRCODE)
                    this.chkDuplicate = 1
                    //this.showNotification("danger", this.$t('dup_val','common'), "", 10000)        
                    //this.chkDuplicate = true        
                } else {
                    this.save()
                }

            }
            this.chkDuplicate = 1
        },

        initPara() {
            this.mstParas = [
                "_rowstatus",				
                "PK", 					
                "ORD", 	
                "ITEM_NM",		
                "ITEM_LNM",
                "IN_TYPE",
                "ITEM_TYPE",
                "DATA_TYPE",
                "EXPITEM_YN",
                "AUTOPOST_YN",
                "SQL_TEXT",
                "REMARK",
                "ITEMEDIT_YN"
            ];
        },
        initMasterData() {
            this.mstData = {
                 _rowstatus: "i",
                PK: "",
                ORD: "0",
                ITEM_NM: "",
                ITEM_LNM: "",
                IN_TYPE: '',
                ITEM_TYPE: '',
                DATA_TYPE: '',
                EXPITEM_YN: "N",
                AUTOPOST_YN: "N",
                SQL_TEXT: "",
                REMARK: "",
                ITEMEDIT_YN: "N"
            };
    },
        // onConfirm() {
        //     let a = 1;

        // },
           // onAddItemEntry() {
        //     this.engNameEditYesNo = false

        //     //this.isProcessing = true

        //     let newRow = {
        //         PK: "",
        //         ORD: "0",
        //         ITEM_NM: "",
        //         ITEM_LNM: "",
        //         IN_TYPE: '',
        //         ITEM_TYPE: '',
        //         DATA_TYPE: '',
        //         EXPITEM_YN: "N",
        //         AUTOPOST_YN: "N",
        //         SQL_TEXT: "",
        //         REMARK: "",
        //         ITEMEDIT_YN: "N",
        //         _rowstatus: "i"
        //     };

        //     this.selectedMasterKey = ''
        //     this._rowstatus = 'i'
        //     this.orderedNumber = "0"
        //     this.itemNameEng = ""
        //     this.itemNameLocal = ""
        //     this.selectedInputType = 'C'
        //     this.selectedItemType = this.listItemType.length ? this.listItemType[0].CODE : ''
        //     this.selectedDataType = 'C'
        //     this.checkedEditYesNo = "N"
        //     this.inputSqlText = ""
        //     this.checkedPrintOut = "N"
        //     this.checkedShow = "N"
        //     this.itemDescription = ""

        //     this.selectedRow = newRow

        // },

        // async save() {

        //     this.isProcessing = true

        //     let pa = []
        //     pa = [this.selectedRow._rowstatus, this.selectedRow.PK, this.orderedNumber, this.itemNameEng, this.itemNameLocal, this.selectedInputType, this.selectedItemType, this.selectedDataType,
        //         this.checkedPrintOut, this.checkedShow, this.inputSqlText, this.itemDescription, this.checkedEditYesNo
        //     ]

        //     this.$axios.$post("dso/callproc", {
        //             proc: 'ac_upd_6015020_detail_itemnm',
        //             para: pa
        //         })
        //         .then((res) => {
        //             if (res.data) {
        //                 const errorCode = res.data[0].ERRCODE
        //                 if (errorCode == '0') {
        //                     const updatedPK = res.data[0].PK
        //                     this.isProcessing = false
        //                     this.engNameEditYesNo = true
        //                     this.showNotification('success', this.$t('update_success', 'common'), '')
        //                     this.selectedMasterKey = updatedPK
        //                     this.getListItemEntry()

        //                     //this.getDetailsByItemPK(this.selectedMasterKey)

        //                 } else {

        //                     this.isProcessing = false
        //                     this.errorItemNMEng = this.errorMessage.ITEM_NM
        //                     //this.showNotification('danger', this.$t(errorCode, 'COMMON'), res.message)

        //                 }

        //             } else {
        //                 this.isProcessing = false
        //                 this.showNotification('danger', this.$t('error_occurs', 'common'), res.message)
        //             }

        //         })
        //         .catch((e) => {
        //             this.isProcessing = false
        //             this.showNotification('danger', this.$t('error_occurs', 'common'), e.message)
        //         })

        // },
        //Hien thi du lieu ra cac field freeform
        // FillDetailFields(data) {

        //     if (data) {

        //         this.selectedRow = data
        //         this.orderedNumber = this.selectedRow.ORD
        //         this.itemNameEng = this.selectedRow.ITEM_NM
        //         this.itemNameLocal = this.selectedRow.ITEM_LNM
        //         this.selectedInputType = this.selectedRow.IN_TYPE
        //         this.selectedItemType = this.selectedRow.ITEM_TYPE
        //         this.selectedDataType = this.selectedRow.DATA_TYPE
        //         this.checkedEditYesNo = this.selectedRow.ITEMEDIT_YN
        //         this.inputSqlText = this.selectedRow.SQL_TEXT
        //         this.checkedPrintOut = this.selectedRow.EXPITEM_YN
        //         this.checkedShow = this.selectedRow.AUTOPOST_YN
        //         this.itemDescription = this.selectedRow.REMARK
        //         this.selectedRow._rowstatus = ''

        //     } else {
        //         this.selectedRow = [];
        //         this._rowstatus = ''
        //         this.orderedNumber = ""
        //         this.itemNameEng = ""
        //         this.itemNameLocal = ""
        //         this.selectedInputType = null
        //         this.selectedItemType = null
        //         this.selectedDataType = null
        //         this.checkedEditYesNo = "N"
        //         this.inputSqlText = ""
        //         this.checkedPrintOut = "N"
        //         this.checkedShow = "N"
        //         this.itemDescription = ""

        //     }

        // },
        // openDeleteDialog() {
        //     this.$refs.deleteDialog.dialogIsShow = true
        //     this.deleteProps = {
        //         proc: "ac_upd_6015020_detail_itemnm",
        //         para: ["d", this.selectedMasterKey, "", "", "", "", "", "", "", "", "", "", ""],
        //         arrayName: "listItemEntry"
        //     };
        // },

        // removeDeletedItem(deletedItemPK, arrayName) {
        //     deletedItemPK = this.selectedMasterKey
        //     //alert(deletedItemPK)
        //     if (deletedItemPK > 0) {
        //         const idx = this.listItemEntry.findIndex(x => x.PK === deletedItemPK);
        //         //alert(idx)
        //         //if (idx > -1) {
        //         this.FillDetailFields([])
        //         this.getListItemEntry()

        //         //this.listItemEntry.splice(idx, 1);
        //         //}
        //     }
        // },

    }

};
</script>
