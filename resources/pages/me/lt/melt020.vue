<!--=================================================================
[Form info: Delivery Lot Tracking]
[create][vng-154/dvg 2023.06.14] 
*********************Modify info********************** 

******************************************************
Notes: 
=====================================================================-->
<!--===[B][template]============================================================ [B][template] =========================================================[B][template]===-->
<template>
<div>
    <!--===[B][layout]===-->
    <GwGridLayout dense colsPerRow="1" @callBackHeight="parentHeight = $event">
        <!-- left -->
        <GwGridLayout :colspan="cols_left" v-show="show_left" child dense colsPerRow="1" @callBackHeight="childrenHeight = $event" eager>
            <!-- row 1 -->
            <BaseDatePicker colspan="4" start :label="$t('from')" v-model="dtFrom" />
            <BaseDatePicker colspan="4" today :label="$t('to')" v-model="dtTo" />
            <GwFlexBox colspan="4">
                <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onClick('grdM')" :disabled="isProcessing" />
            </GwFlexBox>
            <!-- row 2 -->
            <BaseSelect colspan="4" :label="$t('option')" v-model="selOption" :lstData="cboOption" item-text="NAME" item-value="CODE" />
            <BaseInput colspan="8" :label="$t('text_search')" v-model="txtSearchList" />
            <!-- row 3 -->
            <BaseInput colspan="8" :label="$t('buyer')" v-model="txtBuyerSearch" />
            <BaseSelect colspan="4" :label="$t('itf')" v-model="selInterface" :lstData="cboInterface" item-text="NAME" item-value="CODE" :text_all="$t('all')" />
            <!-- row 5 -->
            <GwTreeView colspan="12" ref="codeTreeList" :checkBoxesMode="'normal'" dataStructure="plain" :items="trMList" parentKey="PARENT_PK" keyValue="PK" keyDisplay="CODE_NAME" :height="grdMHeight" @onSelectionChanged="onSelectionChangedTree" />
        </GwGridLayout>
        <!-- right -->
        <GwGridLayout :colspan="show_left ? 9 : 12" child dense colsPerRow="1" @callBackHeight="childrenHeight = $event" eager>
            <!-- row 1 -->
            <GwFlexBox colspan="1">
                <BaseButton :icon_type="btnIconType" :disabled="isProcessing" btn_type="icon" @onclick="onClick('toggleLeft')" />
            </GwFlexBox>
            <GwFlexBox colspan="3">
                <span class="font-weight-bold">{{ totalDeliQty }} </span>
            </GwFlexBox>
            <GwFlexBox colspan="5" justify="end">
                <v-sheet width="20%" class="pr-2 d-flex flex-wrap">
                    <span class="pr-2 d-flex flex-wrap red--text"> {{ flowMsg }} </span>
                </v-sheet>
                <v-sheet width="80%" class="pa-2 d-flex flex-wrap">
                    <span v-for="item in dataBlendingRatio" :key="item.id"> {{ item.text }} </span>
                </v-sheet>
            </GwFlexBox>
            <GwFlexBox colspan="3" justify="end">
                <BaseButton icon_type="flow" :btn_text="$t('send_morningmate')" @onclick="onClick('sendFlow')" :disabled="isProcessing || lot_no_list == ''" />
                <BaseButton icon_type="email" :btn_text="$t('send_mail')" @onclick="onClick('sendMail')" :disabled="isProcessing || lot_no_list == ''" />
            </GwFlexBox>
            <!-- row 3 -->
            <DataGridView colspan="12" ref="grdItem" :max_height="grdItemHeight" :header="grdItemHeader" :sel_procedure="grdItemSelProc" :filter_paras="grdItemSelParam" @setDataSource="afterload" @exportExcel="exportExcel" @cellDblClick="onShowAttach" @onContextMenuPreparing="onContextMenuPreparing"/>
        </GwGridLayout>
    </GwGridLayout>
    <!--===[E][layout]===-->
    <!--===[B][include component tag]===-->
    <GwLoading :visible="gwLoading" />
    <!--===[E][include component tag]===-->

    <v-dialog id="send-mail-dialog" max-width="650" v-model="dialogSendMailIsShow">
        <v-card>
            <v-card-title class="headline primary-gradient white--text py-2">
                <span>{{ $t("do_you_want_to_attach_file_when_sending_mail") }}</span>
            </v-card-title>
            <v-card-actions>
                <template>
                    <v-container fluid>
                        <v-row dense>
                            <v-col cols="2"></v-col>
                            <v-col cols="8">
                                <v-btn outlined block color="success" @click="onAttachFileToSendMail(true)">
                                    <v-icon left>mdi-paperclip-plus</v-icon>
                                    {{ $t("select_attach_files_and_send_mail") }}
                                </v-btn>
                            </v-col>
                        </v-row>
                        <v-row dense>
                            <v-col cols="2"></v-col>
                            <v-col cols="8">
                                <v-btn outlined block color="primary" @click="onAttachFileToSendMail(false)">
                                    <v-icon left>mdi-email-fast-outline</v-icon>
                                    {{ $t("send_mail_without_attach_file") }}
                                </v-btn>
                            </v-col>
                        </v-row>
                        <v-row dense>
                            <v-col cols="2"></v-col>
                            <v-col cols="8">
                                <v-btn outlined block color="error" @click="dialogSendMailIsShow = false">
                                    <v-icon left>mdi-close-circle-outline</v-icon>
                                    {{ $t("cancel") }}
                                </v-btn>
                            </v-col>
                        </v-row>
                    </v-container>
                </template>
            </v-card-actions>
        </v-card>
        <v-file-input ref="refFile" multiple prepend-icon="mdi-paperclip" :label="$t('attach_file')" v-model="attachFiles" v-show="false"></v-file-input>
    </v-dialog>
    <Attachments2FolderDialog ref="refAttachments" master_table="TLG_PO_DOC_D0" :master_table_pk="master_table_pk" :isOnlyView="true" @close="master_table_pk = null" />
</div>
</template>

<!--===[E][template]============================================================ [E][template] =========================================================[E][template]===-->
<!--===[B][script]============================================================== [B][script] ===========================================================[B][script]===-->

<script>
/*===[B][import components address]==================*/
/*===[E][import components address]==================*/
export default {
    /*===[B][props]===================*/
    props: {},
    /*===[B][components]===================*/
    components: {
        Attachments2FolderDialog: () => import("@/components/dialog/Attachments2FolderDialog"),
    },
    /*===[B][data]=========================*/
    asyncData({
        env
    }) {
        return {
            LOCAL_APP_URL: env.LOCAL_APP_URL,
            SMTP_HOST: env.SMTP_HOST
        }
    },

    data: () => ({
        childrenHeight: 0,
        parentHeight: 0,
        btnIconType: "skip_prev",
        dtFrom: "",
        dtTo: "",
        selOption: "",
        txtSearchList: "",
        txtBuyerSearch: "",
        selInterface: "N",
        cols_left: 3,
        show_left: true,
        gwLoading: false,
        dataBlendingRatio: [],
        totalDeliQty: "",
        temp: [{
                id: 1,
                text: "Brazil: 30%, 30KG",
            },
            {
                id: 2,
                text: "US: 40%, 40KG",
            },
            {
                id: 3,
                text: "Aust: 30%, 30KG",
            },
        ],
        trMList: [],
        nodeTreeSelected: [],
        lot_no_list: "",
        flowMsg: "",
        mail_tco_buspartner_pk: 0,
        dialogSendMailIsShow: false,
        dialogDownloadIsShow: false,
        attachFilesInfo: [],
        attachFiles: null,
        master_table_pk: null,
    }),
    /*===[B][created]======================*/
    async created() {
        // console.clear();
        this.initForm();
    },
    /*===[B][watch]========================*/
    watch: {
        attachFiles(val) {
            if (val.length) {
                this.changeFile(val);
            }
        }
    },
    /*===[B][computed]======================*/
    computed: {
        /*==[combobox]==================================================*/
        cboInterface() {
            let _cboInterface = [{
                    CODE: "flow_mail",
                    NAME: this.$t("morningmate_mail_interfaced"),
                },
                {
                    CODE: "flow",
                    NAME: this.$t("morningmate_interfaced"),
                },
                {
                    CODE: "mail",
                    NAME: this.$t("mail_interfaced"),
                },
                {
                    CODE: "N",
                    NAME: this.$t("no_interfaced"),
                },
            ];
            return _cboInterface;
        },
        cboOption() {
            let _cboOption = [{
                    CODE: "LOT",
                    NAME: this.$t("lot"),
                },
                {
                    CODE: "CONTRACT",
                    NAME: this.$t("contract"),
                },
            ];
            return _cboOption;
        },
        /*==[grid Left]==================================================*/
        grdMHeight() {
            let _grdMHeight = this.childrenHeight - 220;
            return _grdMHeight;
        },
        grdMSelProc() {
            let _grdMSelProc = "LG_SEL_MELT010_01";
            return _grdMSelProc;
        },
        grdMSelParam() {
            let _grdMSelParam = [
                this.dtFrom,
                this.dtTo,
                this.selOption,
                this.txtSearchList,
                this.selInterface,
                this.txtBuyerSearch,
                "",
                "",
                "",
            ];
            return _grdMSelParam;
        },
        grdMHeader() {
            let _grdMHeader = [{
                    dataField: "CUSINFO",
                    caption: this.$t("cus_info"),
                    allowEditing: false,
                    width: "100",
                },
                {
                    dataField: "SLIP_NO",
                    caption: this.$t("slip_no"),
                    allowEditing: false,
                    width: "100",
                },
                {
                    dataField: "ITEMINFO",
                    caption: this.$t("item_info"),
                    allowEditing: false,
                    width: "100",
                },
                {
                    dataField: "LOT_NO",
                    caption: this.$t("lot_no"),
                    allowEditing: false,
                    width: "100",
                },
            ];
            return _grdMHeader;
        },
        /*==[grid detail]==================================================*/
        grdItemHeight() {
            let _grdMHeight = this.childrenHeight - 130;
            return _grdMHeight;
        },
        grdItemSelProc() {
            let _grdMSelProc = "LG_SEL_MELT010_02";
            return _grdMSelProc;
        },
        grdItemSelParam() {
            let _grdMSelParam = [this.lot_no_list, "", "", "", "", "", "", "", "", ""];
            return _grdMSelParam;
        },
        grdItemHeader() {
            let _grdItemHeader = [{
                    dataField: "NO",
                    caption: this.$t("no"),
                    allowEditing: false,
                    alignment: "center",
                    allowMerge: true,
                    width: "50",
                    fixed: 'true'
                },
                {
                    dataField: "CONTRACT_NO",
                    caption: this.$t("contract_no"),
                    allowEditing: false,
                    allowMerge: true,
                    width: "200",
                    fixed: 'true'
                },
                {
                    dataField: "OUT_DATE",
                    caption: this.$t("delivery_date"),
                    allowEditing: false,
                    dataType: "date",
                    format: this.curLang.DATE_FORMAT,
                    allowMerge: true,
                    width: "90"
                },
                {
                    dataField: "YARN_ITEM",
                    caption: this.$t("yarn_item"),
                    allowEditing: false,
                    allowMerge: true,
                    width: "200"
                },
                {
                    dataField: "LOT_FG",
                    caption: this.$t("lot_delivery"),
                    allowEditing: false,
                    allowMerge: true,
                    width: "150"
                },
                {
                    dataField: "DELI_KG",
                    caption: this.$t("delivery_kg"),
                    allowEditing: false,
                    allowMerge: true,
                    formatFloat: 2,
                    width: "120"
                },
                {
                    dataField: "FLOW_YN",
                    caption: this.$t("morningmate"),
                    allowEditing: false,
                    allowMerge: true,
                    width: "100"
                },
                {
                    dataField: "MAIL_YN",
                    caption: this.$t("mail"),
                    allowEditing: false,
                    allowMerge: true,
                    width: "50"
                },
                {
                    dataField: "MAT_ITEM",
                    caption: this.$t("mat_item"),
                    allowEditing: false,
                    width: "150"
                },
                {
                    dataField: "MAT_LOT",
                    caption: this.$t("mat_lot"),
                    allowEditing: false,
                    width: "200"
                },
                {
                    dataField: "MAT_KG",
                    caption: this.$t("mat_kg"),
                    allowEditing: false,
                    alignment: "right",
                    columntype: "numeric",
                    formatFloat: 2,
                    width: "90"
                },
                {
                    dataField: "ORIGIN",
                    caption: this.$t("origin"),
                    allowEditing: false,
                    alignment: "center",
                    width: "120"
                },
                {
                    dataField: "CO",
                    caption: this.$t("CO"),
                    allowEditing: false,
                    alignment: "center",
                    width: "120"
                },
                {
                    dataField: "IV",
                    caption: this.$t("invoice"),
                    allowEditing: false,
                    alignment: "center",
                    width: "120"
                },
                {
                    dataField: "BL",
                    caption: this.$t("b/l"),
                    allowEditing: false,
                    alignment: "center",
                    width: "120"
                },
                {
                    dataField: "LC",
                    caption: this.$t("l/c_no"),
                    allowEditing: false,
                    alignment: "center",
                    width: "120"
                },
            ];
            return _grdItemHeader;
        },
    },
    /*===[B][mounted]======================*/
    mounted() {},
    /*===[B][methods]======================*/
    methods: {
        /*===[B][init control]============*/
        async initForm() {},
        /*===[B][event button]============*/
        async onClick(_type, obj = "") {
            switch (_type) {
                case "toggleLeft":
                    if (this.show_left == true) {
                        this.show_left = false;
                        this.cols_left = 0;
                        this.btnIconType = "skip_next";
                    } else {
                        this.show_left = true;
                        this.cols_left = 3;
                        this.btnIconType = "skip_prev";
                    }
                    this.$refs.grdItem.resizeColumns();
                    break;
                case "sendFlow":
                    this.sendFlowMail("sendFlow");
                    break;
                case "sendMail":
                    this.dialogSendMailIsShow = true;
                    break;
                case "grdM":
                    this.gwLoading = true;
                    try {
                        await this._clearCache("N");
                        this.trMList = [];
                        const rtnTree = [...(await this._getDataList(this.grdMSelProc, this.grdMSelParam))];
                        if (rtnTree.length) {
                            let rtnTreeTrue = [];
                            let rtnTreeChk = rtnTree.filter((x) => x.LEVEL_TYPE == 'DELI');
                            for (let i = 0; i < rtnTree.length; i++) {
                                if (rtnTree[i].LEVEL_TYPE == 'PO_NO') {
                                    const find = rtnTreeChk.filter((x) => x.PARENT_PK == rtnTree[i].PK);
                                    if (find.length > 0) {
                                        rtnTreeTrue.push(rtnTree[i]);
                                    }
                                } else {
                                    rtnTreeTrue.push(rtnTree[i])
                                }
                            }
                            let LtrMList = []
                            rtnTreeChk = rtnTreeTrue.filter((x) => x.LEVEL_TYPE == 'PO_NO');
                            for (let i = 0; i < rtnTreeTrue.length; i++) {
                                if (rtnTreeTrue[i].LEVEL_TYPE == 'CUST') {
                                    const find = rtnTreeChk.filter((x) => x.PARENT_PK == rtnTreeTrue[i].PK);
                                    if (find.length > 0) {
                                        LtrMList.push(rtnTreeTrue[i]);
                                    }
                                } else {
                                    LtrMList.push(rtnTreeTrue[i])
                                }
                            }
                            this.gwLoading = false;
                            this.trMList = [...LtrMList];
                            // this.trMList[0].expanded = true;
                        }
                        this.gwLoading = false;
                        this.lot_no_list = "";
                        this.$refs.grdItem.loadData();
                    } catch (e) {
                        this.gwLoading = false;
                    }
                    break;
                case "grdItemSearch":
                    await this._clearCache("N");
                    this.$refs.grdItem.loadData();
                    break;

                default:
                    break;
            }
        },
        /*===[B][event grid]==============*/
        async onSelectionChangedTree(selectedValues) {
            this.lot_no_list = "";
            this.mail_tco_buspartner_pk = 0;
            this.dataBlendingRatio = [];
            this.totalDeliQty = "";
            let chkCust = "";
            let sumQty = 0;
            if (selectedValues) {
                for (let i = 0; i < selectedValues.length; i++) {
                    // if (selectedValues[i].LEVEL_TYPE == 'CUST') {
                    let _chkCust = selectedValues[i].TCO_BUSPARTNER_PK;
                    if (i == 0) {
                        chkCust = selectedValues[i].TCO_BUSPARTNER_PK;
                    }
                    if (i > 0 && chkCust != _chkCust) {
                        this.showNotification("warning", this.$t("can_not_choose_multi company_pls_choose_one"), "", 5000);
                        await this._clearCache("N");
                        this.$refs.grdItem.loadData();
                        return;
                    }
                    // }
                }

                for (let i = 0; i < selectedValues.length; i++) {
                    let levelType = selectedValues[i].LEVEL_TYPE + "";
                    let lotfg = selectedValues[i].LOT_NO + "";
                    let pk = selectedValues[i].PK + "";
                    // console.log('[vng-154/dvg] > file: melt020.vue:337 > onSelectionChangedTree > lotfg:', lotfg);
                    if (levelType == "LOT") {
                        if (this.lot_no_list.search(pk) == -1 && lotfg != "null") {
                            this.lot_no_list = this.lot_no_list + ";" + selectedValues[i].PK;
                            this.mail_tco_buspartner_pk = selectedValues[i].TCO_BUSPARTNER_PK;
                            sumQty = sumQty + selectedValues[i].QTY;
                        }
                    }

                    // console.log('[vng-154/dvg] > file: melt020.vue:314 > onSelectionChangedTree > this.lot_no_list:', this.lot_no_list);
                }
                this.totalDeliQty = this.$t('total_delivery_qty') + ": " + this.formatNum(sumQty) + " KG";
                // console.log('[vng-154/dvg] > file: melt020.vue:283 > onSelectionChangedTree > selectedValues:', selectedValues);
                // nodeTreeSelected
                // this.onClick('grdItemSearch');
            }
            await this._clearCache("N");
            this.$refs.grdItem.loadData();
        },
        formatNum(num, precision = 2) {
            let lNumText = "";
            let n = parseFloat(num).toFixed(precision).toString();
            if (precision > 0) {
                let n2 = n.substr(0, n.indexOf("."));
                let n3 = n.substr(n.indexOf(".") + 1, n.length - 1);
                let z = n2.replace(/\B(?=(\d{3})+(?!\d))/g, ",") + "." + n3;
                return z;
            } else {
                return n.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
            }
        },
        afterload() {
            this.dataBlendingRatio = [];
            // this.totalDeliQty = "";
            this.flowMsg = "";
            setTimeout(() => {
                let _data = this.$refs.grdItem.getDataSource();
                if (_data.length > 0) {
                    let _obj = [{
                        id: "",
                        text: "",
                    }, ];

                    _data.forEach((e) => {
                        if (!_obj.find((x) => x.id == e.ORIGIN))
                            _obj.push({
                                id: e.ORIGIN,
                                text: e.RATIO,
                            });
                    });
                    // this.totalDeliQty = this.$t('total_delivery_qty') + ": " + this.formatNum(_data[0].TOTAL_QTY) + " KG";
                    this.dataBlendingRatio = _obj;
                    this.nodeTreeSelected = _data[0].RATIO;
                }
            }, 1000);
        },
        exportExcel(buffer) {
            console.log("[vng-154/dvg] > file: melt020.vue:377 > exportExcel > buffer:", buffer);
        },
        /*===[B][event dialog]============*/
        onAttachFileToSendMail(isAttach) {
            this.attachFiles = [];
            this.attachFilesInfo = [];

            if (isAttach) {
                this.$refs.refFile.$refs.input.click();
            } else {
                this.sendFlowMail("sendMail");
            }
        },
        downloadFileList(fileList) {
            console.log(fileList);
            fileList.forEach(async (file) => {
                console.log(file);
                saveAs(new Blob([await this.$axios.$get("/dso/getfile?file_name=" + file.FILE_BASE_URL, {responseType: "blob"})], {type: file.FILE_TYPE}), [file.FILE_NAME]);
            });
        },

        onContextMenuPreparing(e) {
            let filePK = null;
            let fileMasterPK = e.row.data.TLG_PO_DOC_M_PK;
            let fileList = [];
            switch (e.column.dataField) {
                case "CO":
                    filePK = e.row.data.CO_PK;
                    break;
                case "IV":
                    filePK = e.row.data.IV_PK;
                    break;
                case "BL":
                    filePK = e.row.data.BL_PK;
                    break;
                case "LC":
                    filePK = e.row.data.LC_PK;
                    break;
            }

            let contextMenuItemsExtra = [{
                text: this.$t("download_all_attached_file_in_datatable"),
                icon: "download",
                onItemClick: async () => {
                    let fileMasterPKList = [];
                    await this.$refs.grdItem.getDataSource().forEach(data => {
                        if (!fileMasterPKList.includes(data.TLG_PO_DOC_M_PK)) {
                            fileMasterPKList.push(data.TLG_PO_DOC_M_PK);
                        }
                    });

                    fileList = await this._callProcedure("LG_SEL_MELT020_DOWNLOAD", ["FILETABLE", fileMasterPKList.toString()]);
                    this.downloadFileList(fileList);
                },
            }];

            if (fileMasterPK) {
                contextMenuItemsExtra.unshift({
                    text: this.$t("download_this_row_attached_file"),
                    icon: "download",
                    onItemClick: async () => {
                        fileList = await this._callProcedure("LG_SEL_MELT020_DOWNLOAD", ["FILEROW", fileMasterPK]);
                        this.downloadFileList(fileList);
                    },
                });
            }

            if (filePK) {
                contextMenuItemsExtra.unshift({
                    text: this.$t("download_this_attached_file"),
                    icon: "download",
                    onItemClick: async () => {
                        fileList = await this._callProcedure("LG_SEL_MELT020_DOWNLOAD", ["FILECELL", filePK]);
                        this.downloadFileList(fileList);
                    },
                });
            }

            this.$refs.grdItem.contextMenuItemsExtra = contextMenuItemsExtra;
        },
      
        async changeFile(attachFiles) {
            if (!attachFiles.length) {
                return;
            }
            if (attachFiles.length > 4) {
                this.showNotification("warning", this.$t("please_select_up_to_4_files"));
                return;
            }
            let totalSize = 0
            await attachFiles.forEach(async file => {
                totalSize += file.size;
            });
            let mb25 = 26214400;
            if (totalSize > mb25) { //attach_files_smaller_than_25mb
                this.showNotification("warning", this.$t("total_size_attached_files_must_be_less_than_25mb"));
                return;
            }

            await setTimeout(async () => {
                this.gwLoading = true;
            }, 1);

            attachFiles.forEach(async file => {
                const formData = new FormData();
                formData.append("file", file);
                formData.append("folder", "OneTimeUse");
                await this.$axios({
                    method: "post",
                    url: "/dso/uploadfile2folder",
                    data: formData
                }).then(async (res) => {
                    if (res.data) {
                        await this.attachFilesInfo.push({
                            filename: file.name,
                            path: this.LOCAL_APP_URL + res.data
                        })
                    }
                });
            });

            await setTimeout(async () => {
                await this.sendFlowMail("sendMail");
            }, 30000 * totalSize / mb25); //timeout with files size
            this.gwLoading = false;
        },
        onShowAttach(_e) {

            console.log(this.$refs.grdItem);

            switch (_e.column.dataField) {
                case "CO":
                    this.master_table_pk = _e.data.CO_PK;
                    break;
                case "IV":
                    this.master_table_pk = _e.data.IV_PK;
                    break;
                case "BL":
                    this.master_table_pk = _e.data.BL_PK;
                    break;
                case "LC":
                    this.master_table_pk = _e.data.LC_PK;
                    break;
            }

            console.log(this.master_table_pk);

            this.gwLoading = true;
            if (this.master_table_pk) {
                this.$refs.refAttachments.dialogSendMailIsShow = true;
            }
            this.gwLoading = false;
        },
        /*===[B][function]================*/
        async sendFlowMail(_type, obj = "") {
            this.gwLoading = true;
            switch (_type) {
                case "sendFlow":
                    try {
                        this._clearCache("N");
                        //this.lot_no_list = "617";
                        // COLABO_SRNO, COMMT_TTL, CNTN, BASE64_FILE_REC, FILE_REC, ...MORE
                        let _fileName = "melt020_delivery_lot_tracking";
                        let _fileExt = "xlsx";
                        let _fileFullNm = _fileName + "." + _fileExt;
                        let _filePath = "report/me/lt/" + _fileName + "." + _fileExt;
                        let _fileContent = [{
                            sheet: 1,
                            insertRows: [{
                                startRow: 6,
                                proc: this.grdItemSelProc,
                                params: [...this.grdItemSelParam],
                            }, ],
                        }, ];
                        const _returnBlobFile = await this.$axios.$get("/dso/makereport", {
                            responseType: "blob",
                            params: {
                                template: _filePath,
                                excel: JSON.stringify(_fileContent),
                                convert: _fileExt,
                            },
                        });
                        if (_returnBlobFile) {
                            //this._ExcelSaveAs(_returnBlobFile, _fileFullNm);
                            const rtnBase64 = await this._blobFileToBase64(_returnBlobFile);
                            let FILE_REC = [{
                                ORG_FILE_NM: _fileFullNm,
                                SAVE_FILE_NM: rtnBase64.replace(
                                    `data:application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;base64,`,
                                    ""
                                ),
                            }, ];
                            /*Get content flow info*/
                            const dsoData = {
                                type: "list",
                                selpro: "LG_SEL_MELT010_SEND_FLOW_MAIL",
                                para: [this.lot_no_list, "", "", "", "", "", "", "", "", "FLOW"],
                            };
                            const rtnData = await this._dsoCall(dsoData, "select", false);
                            if (rtnData) {
                                /*=====================*/
                                let flowProjectId = rtnData[0].FLOW_PROJECT_ID; //"1854342";
                                let flow_Title = rtnData[0].FLOW_TITLE;
                                let flow_Content = rtnData[0].FLOW_CONTENT;

                                // let flowTitle = rtnData[0].TITLE; //"Traceability Report";
                                // let flowContent = rtnData[0].HEADER; //`First of all, thank you for your interest in and purchase of our products\nThe raw material information requested by your company is as follows`;
                                // flowContent = flowContent + `\n\n<f_b>` + rtnData[0].TITLE_CONTRACT_NO + `</f_b>`; //<f_b>1. CONTRACT NO</f_b>
                                // flowContent = flowContent + `\n` + rtnData[0].CONTRACT_NO;
                                // flowContent = flowContent + `\n\n<f_b>` + rtnData[0].TITLE_YARN_DETAIL + `</f_b>`; //<f_b>2. YARN INFORMATION</f_b>
                                // flowContent = flowContent + `\n` + rtnData[0].YARN_DEATIL;
                                // flowContent = flowContent + `\n\n<f_b>` + rtnData[0].BLENDING_RATIO + `</f_b>`; //<f_b>3. BLENDING RATIO</f_b>
                                // flowContent = flowContent + `\n` + rtnData[0].RATIO;
                                // flowContent = flowContent + `\n` + rtnData[0].FOOTER
                                /*flowContent = flowContent + ` \n 1. Contract No:`;
                                              let contract_no = " ";
                                              for (let i = 0; i < rtnData.length; i++) {
                                                  let _contract_no = rtnData[i].CONTRACT_NO
                                                  if (contract_no.search(_contract_no) == -1) {
                                                      contract_no = contract_no + " " + _contract_no;
                                                  }
                                              }
                                              flowContent = flowContent + contract_no;
                                              flowContent = flowContent + ` \n 2. Yarn `;
                                              let yarn_detail = " "; 
                                              for (let i = 0; i < rtnData.length; i++) {
                                                  let _yarn_detail = rtnData[i].YARN_DETAIL; 
                                                  if (yarn_detail.search(_yarn_detail) == -1) { 
                                                      yarn_detail = yarn_detail + ` \n \t \t - ` + _yarn_detail;
                                                  }
                                                  console.log('[vng-154/dvg] > file: melt020.vue:343 > onClick > yarn_detail:', yarn_detail);
                                              }
                                              flowContent = flowContent + yarn_detail;

                                              flowContent = flowContent + ` \n 3. Blending Ratio:  `; 
                                              let ratio = " ";
                                              for (let i = 0; i < rtnData.length; i++) {
                                                  let _ratio = rtnData[i].RATIO
                                                  if (ratio.search(_ratio) == -1) {
                                                      ratio = ratio + ` \n \t \t - ` + _ratio;
                                                  }
                                              }
                                              flowContent = flowContent + ratio;*/

                                // `\n※ Please refer to the attached files for detailed information of the raw material.\n\nWe wish continuous success of your firm's future endeavours.\nPlease do not hesitate to contact us as below, if you need any support.\n\nMS TRẦN THỊ MỸ LI\nSales Team Traceability Manager\n(+84) 028-3740-6396 / 7\nmyli@kyungbangvn.com`;
                                let flowsData = {
                                    colabo_srno: flowProjectId,
                                    commt_ttl: flow_Title, //flowTitle,
                                    cntn: flow_Content, //flowContent,
                                    file_rec: FILE_REC,
                                };
                                //console.log(flowsData); // FlowArticle
                                const flowRtn = await this.$axios.$post("flow/sendarticle", flowsData);
                                if (flowRtn) {

                                    this.flowMsg =
                                        flowRtn && flowRtn.code == "200" ? this.$t("the_morningmate_article_was_created_successfully") : "";
                                    this.showNotification("success", this.$t("the_morningmate_article_was_created_successfully"), "", 5000);
                                    if (flowRtn.code == "200") {
                                        const dsoUpdFlow = {
                                            type: "list",
                                            selpro: "LG_UPD_MELT010_SEND_FLOW_MAIL",
                                            para: [this.lot_no_list, "", "", "", "", "", "", "", "", "FLOW"],
                                        };
                                        const rtndsoUpdFlow = await this._dsoCall(dsoUpdFlow, "select", false);
                                        if (rtndsoUpdFlow) this.$refs.grdItem.loadData();
                                        this.gwLoading = false;
                                    }
                                }
                                this.gwLoading = false;
                            }
                        } else {
                            this.gwLoading = false;
                            this.showNotification("warning", this.$t("can_not_send_morningmate"), "", 1000);
                            return;
                        }
                    } catch (e) {
                        this.gwLoading = false;
                    }
                    break;
                case "sendMail":
                    /*Get content mail info*/
                    let _fileName = "melt020_delivery_lot_tracking";
                    let _fileExt = "xlsx";
                    let _fileFullNm = _fileName + "." + _fileExt;
                    let _filePath = "report/me/lt/" + _fileName + "." + _fileExt;
                    let _fileContent = [{
                        sheet: 1,
                        insertRows: [{
                            startRow: 6,
                            proc: this.grdItemSelProc,
                            params: [...this.grdItemSelParam],
                        }, ],
                    }, ];
                    const _returnBlobFile = await this.$axios.$get("/dso/makereport", {
                        responseType: "blob",
                        params: {
                            template: _filePath,
                            excel: JSON.stringify(_fileContent),
                            convert: _fileExt,
                        },
                    });

                    if (_returnBlobFile) {
                        const dsoData = {
                            type: "list",
                            selpro: "LG_SEL_MELT010_SEND_FLOW_MAIL",
                            para: [this.lot_no_list, "", "", "", "", "", "", "", "", "MAIL"],
                        };
                        const rtnData = await this._dsoCall(dsoData, "select", false);
                        if (rtnData) {
                            try {
                                this.mail_to = rtnData[0].MAIL_OPTION_TO;
                                if (this.mail_to == '') {
                                    return this.showNotification("warning", this.$t('please_setup_receive_mail_for_this_client'), "", 9000);
                                }

                                const subject = this._replaceString(rtnData[0].MAIL_TITLE, {})
                                const bodyHTML = rtnData[0].MAIL_CONTENT
                                let attachments = [];
                                const formData = new FormData();
                                formData.append("file", new File([_returnBlobFile], new Date().getTime() + "." + _fileExt));
                                formData.append("folder", "OneTimeUse");

                                await this.$axios({
                                    method: "post",
                                    url: "/dso/uploadfile2folder",
                                    data: formData
                                }).then(async (res) => {
                                    if (res.data) {
                                        attachments.push({
                                            filename: _fileFullNm,
                                            path: this.LOCAL_APP_URL + res.data
                                        })
                                    }
                                });

                                attachments = await [...attachments, ...this.attachFilesInfo];

                                let mail_option = {
                                    from: '',
                                    to: this.mail_to, // tranbichlieu142@gmail.com ,annqt@ajtotalvn.com accounting@ajtotalvn.com// list of receivers, separate by comma(;)
                                    cc: rtnData[0].MAIL_OPTION_CC,
                                    subject: subject, // Subject line
                                    text: '', // plain text body
                                    html: bodyHTML, // html body,
                                    attachments: attachments,
                                }

                                let postJson = {}, api = "dso/sendgmail";
                                if(this.SMTP_HOST){
                                    postJson = {
                                        mail_option: mail_option,
                                        tco_buspartner_pk: this.mail_tco_buspartner_pk,
                                        tco_busplace_pk: 0,
                                        mail_type: '30',
                                        template_pk: 0,
                                        template_binding: {},
                                        smtp_host: "SMTP_HOST",
                                        smtp_port: "SMTP_PORT",
                                        smtp_user: "SMTP_USER",
                                        smtp_pass: "SMTP_PASS",
                                    }
                                    api = "dso/sendmail";
                                }
                                else{
                                    postJson = {
                                        mail_option: mail_option,
                                        tco_buspartner_pk: this.mail_tco_buspartner_pk,
                                        tco_busplace_pk: 0,
                                        mail_type: '30',
                                        template_pk: 0,
                                        template_binding: {},
                                    }
                                    api = "dso/sendgmail";
                                }
                                const res = await this.$axios.$post(api, postJson)

                                if (res.success) {
                                    this.showNotification("success", this.$t(res.message) + ". Sent to: " + mail_option.to, "", 7000);
                                    const dsoUpdFlow = {
                                        type: "list",
                                        selpro: "LG_UPD_MELT010_SEND_FLOW_MAIL",
                                        para: [this.lot_no_list, "", "", "", "", "", "", "", "", "MAIL"],
                                    };
                                    const rtndsoUpdFlow = await this._dsoCall(dsoUpdFlow, "select", false);
                                    if (rtndsoUpdFlow) this.$refs.grdItem.loadData();
                                    this.gwLoading = false;

                                } else {
                                    this.showNotification("error", this.$t(res.message), "", 9000);
                                }

                                this.attachFiles = [];
                                this.attachFilesInfo = [];
                                this.gwLoading = false;
                                this.dialogSendMailIsShow = false;
                            } catch (e) {
                                this.attachFiles = [];
                                this.attachFilesInfo = [];
                                this.gwLoading = false;
                                this.dialogSendMailIsShow = false;
                                this.showNotification("error", e.message, "", 9000);
                                console.log(e)
                            }
                        }
                    }
                    break;
            }
            this.gwLoading = false;
        },
    },
};
</script>
 
<style lang="scss">
.dx-treeview .dx-treeview-node[aria-level="1"] {
    font-weight: bold;
}
</style>
<!--===[E][script]============================================================== [E][script] ===========================================================[E][script]===-->
