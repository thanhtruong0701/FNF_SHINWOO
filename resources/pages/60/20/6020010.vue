<template>
<v-container fluid class="px-0 pt-0">
    <v-card>
        <v-row align="center">
            <v-col cols='3' class="pl-4">
                <v-select dense cache-items hide-details outlined item-value="PK" item-text="TEXT" :label="$t('company', 'common')" :items="companyList" v-model="selectedCompany" class="white">
                </v-select>
            </v-col>
            <v-col cols="3">
                <v-row align="center" justify="space-between" no-gutters>
                    <v-col md="5">
                        <v-select dense cache-items hide-details outlined item-value="PK" item-text="TEXT" :label="$t('period')" :items="periodList" v-model="lstPeriod" class="white" @change="onChangePeriod">
                        </v-select>
                    </v-col>
                     <v-col md="7" class="pl-5">
                        <date-picker :type="pickerType" :label="$t('base_date')" @returnValue="base_date = $event" dense outlined></date-picker>
                    </v-col>
                </v-row>
            </v-col>
            <v-col col="6" class="text-right pr-4">
                <div class="d-flex justify-end">
                    <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onSearch" />
                    <BaseButton icon_type="new" :btn_text="$t('addnew')" :disabled="isProcessing" @onclick="addNew" />
                    <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="isProcessing" @onclick="onSave" />
                    <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing " @onclick="onDeleteCf" />
                    <BaseButton icon_type="copy" :btn_text="$t('popup')" :disabled="isProcessing" @onclick="onPopUp" />
                </div>
                <!-- <v-btn icon tile color="currentTheme" @click="onSearch">
                    <v-icon>mdi-magnify</v-icon>
                </v-btn>
                <v-btn icon tile color="success" @click="addNew">
                    <v-icon>mdi-plus-thick</v-icon>
                </v-btn>
                <v-btn icon tile :color="currentTheme" @click="onSave">
                    <v-icon>mdi-content-save</v-icon>
                </v-btn>
                <v-btn icon tile color="red" ref="btnDelete" @click="onDeleteCf">
                    <v-icon>mdi-close-thick</v-icon>
                </v-btn>
                <v-btn icon tile :color="currentTheme" @click="onPopUp">
                    <v-icon>mdi-content-copy</v-icon>
                </v-btn> -->
            </v-col>
        </v-row>
        <v-row align="center">
            <v-col cols="12">
                <v-card v-resize="onResize">
                    <DxDataGrid ref="grid_RATE" column-resizing-mode="widget" :allow-column-resizing="true" :data-source="dataList" :height="limitHeight" :show-borders="true" :show-row-lines="true" :loadPanel="{ enabled: true, text: $t('is_loading', 'common') }" key-expr="PK" @row-updated="onCellChanged" @selection-changed="onSelectionChanged">
                        <DxColumn data-field="TCO_COMPANY_PK" :caption="$t('company', 'common')">
                            <DxLookup display-expr="TEXT" value-expr="PK" :data-source="companyList" />
                        </DxColumn>
                        <DxColumn data-field="CCY" :caption="$t('ccy', 'common')">
                            <DxLookup display-expr="NAME" value-expr="CODE" :data-source="ccylist" />
                        </DxColumn>

                        <DxColumn data-field="INTERNAL_SELL_RATE" :allow-editing="true" dataType="number" format="###,###" css-class="cell-align-right" :caption="$t('internal_sell_rate')" width="0">
                        </DxColumn>
                        <DxColumn data-field="INTERNAL_BUY_RATE" :allow-editing="true" dataType="number" format="###,###" css-class="cell-align-right" :caption="$t('internal_buy_rate')" width="0">
                        </DxColumn>
                        <DxColumn data-field="TTB_RATE" :allow-editing="true" dataType="number" format="###,###" css-class="cell-align-right" :caption="$t('ttb_rate')">
                        </DxColumn>
                        <DxColumn data-field="TTS_RATE" :allow-editing="true" dataType="number" format="###,###" css-class="cell-align-right" :caption="$t('tts_rate')">
                        </DxColumn>
                        <DxColumn data-field="TTM_RATE" :allow-editing="true" dataType="number" format="###,###" css-class="cell-align-right" :caption="$t('ttm_rate')">
                        </DxColumn>
                        <DxColumn data-field="TTMP_RATE" :allow-editing="true" dataType="number" format="###,###" css-class="cell-align-right" :caption="$t('ttmp_rate')">
                        </DxColumn>
                        <template #yn-template="{ data }">
                            <DxCheckBox :value="data.value === 'Y' ? true : false" @valueChanged="valueChanged($event, data.column.dataField, data.data)" />
                        </template>
                        <DxEditing :allow-updating="true" start-edit-action="dblClick" mode="cell" />
                        <DxScrolling mode="infinite" />
                        <DxKeyboardNavigation :edit-on-key-press="true" />
                        <DxSelection v-if="multiselect" mode="multiple" />
                        <DxSelection v-if="!multiselect" mode="single" />
                    </DxDataGrid>
                </v-card>
            </v-col>
            <delete-confirm v-if="deleteDialog" @onCloseDialog="deleteDialog = false" @onConfirm="onDelete"></delete-confirm>
            <base-rate-entry-dialog ref="baseRateEntryDialog"></base-rate-entry-dialog>
        </v-row>
    </v-card>
</v-container>
</template>

<script>
import moment from "moment";
import ActionConfirm from '@/components/dialog/ActionConfirmDialog';
import DeleteConfirm from '@/components/dialog/DeleteConfirmDialog';
export default {
    layout: 'default',
    middleware: 'user',

    components: {
        DatePicker: () => import("@/components/control/DatePicker"),
        DeleteDialog: () => import("@/components/dialog/DeleteDialog"),
        BaseRateEntryDialog: () => import("@/components/dialog/BaseRateEntryDialog"),
        DeleteConfirm
    },

    data: () => ({
        actionDialog: false,
        deleteDialog: false,
        companyList: [],
        base_date: '',
        selectedCompany: '',

        ccylist: [],
        dataList: [],
        selectList: [],
        beforeDataUpdate: [],
        multiselect: false,
        periodList: [],
        lstPeriod: "",
        pickerType: 'date'
    }),

  async created() {
        this.selectedCompany = this.user.TCO_COMPANY_PK;
        this.getCompanyList();
        this.getccy();
        this.onChangePeriod();
         const dso = {
                type: 'list',
                selpro: 'AC_GET_COMMONCODE_EI',
                para: [this.selectedCompany, 'ACJS0140']
            }
            this.periodList = await this._dsoCall(dso, 'select', false)
            this.lstPeriod = this.periodList[0].PK;
            this.pickerType = "date";
            this.base_date = this._CurrentDate();

    },

    computed: {
        user: function () {
            return this.$store.getters["auth/user"];
        },
        limitHeight() {
            return this.windowHeight - 220
        }
    },

    watch: {
        selectedCompany(value) {
            if (value && this.isProcess == false) {
                this.isProcess = true;
                this.onSearch();
            }
        },
    },
    mounted() {

    },

    filters: {
        formatOrg(value, orgList) {
            let text = ''
            const found = orgList.find(item => item.PK === value)
            if (found) {
                text = found.TEXT.replace(/\./g, '')
            }
            return text
        },
        formatMonthYear(value, fromFormat, toFormat) {
            let rtn = '';
            if (value) {
                let date = moment(String(value), fromFormat);
                rtn = moment(date).format(toFormat);
            }
            return rtn;
        }
    },

    methods: {
        async getCompanyList() {
            const dso = {
                type: 'list',
                selpro: 'SYS_SEL_LIST_COMPANY',
                para: [this.user.PK]
            }
            const result = await this._dsoCall(dso, 'select', false)
            if (result) {
                this.companyList = result;
                this.selectedCompany = this.companyList[0].PK;
            } else {
                this.companyList = [];
                this.selectedCompany = "";
            }
        },

        async getccy() {
            const dso_ccy_list = {
                type: 'list',
                selpro: 'sys_sel_common_code_name',
                para: ['ACAB0110']
            }
            this.ccylist = await this._dsoCall(dso_ccy_list, 'select', false)
        },

        async onSearch() {
            const dso = {
                type: 'grid',
                selpro: 'ac_sel_6020010_2',
                para: [this.base_date, this.selectedCompany]
            };
            this.dataList = await this._dsoCall(dso, "select", false);

        },

        addNew() {

            //this.$refs.grid_RATE.instance.addRow();
            let newRow = {
                _rowstatus: 'i',
                PK: this._uniqueID(),
                STD_YMD: this.base_date,
                STD_YM: this.base_date,
                TCO_COMPANY_PK: this.selectedCompany,
                CCY: '',
                INTERNAL_SELL_RATE: '',
                INTERNAL_BUY_RATE: '',
                TTB_RATE: '',
                TTS_RATE: '',
                TTM_RATE: '',
                TTMP_RATE: ''
            };
            // this.$refs.grid_RATE.instance.addRow(newRow);

            this.dataList.unshift(newRow);
            console.log(this.dataList)
        },

        onDeleteCf() {
            this.deleteDialog = true;

        },

        onDelete() {
            for (let i = 0; i < this.dataList.length; i++) {
                if (this.selectList.includes(this.dataList[i].PK)) {
                    // this.dataList[i].USER_PK=this.getUser.PK;
                    this.dataList[i]._rowstatus = "d";
                }
            }
            this.onSave();
        },
        onPopUp() {
            this.$refs.baseRateEntryDialog.dialogIsShow = true;
        },
        onSave() {
            this.$refs.grid_RATE.instance.saveEditData().then(async () => {
                const dso = {
                    type: 'grid',
                    selpro: 'ac_sel_6020010_2',
                    updpro: 'ac_upd_6020010_1',
                    para: [this.base_date, this.selectedCompany], //type array[]
                    elname: [
                        '_rowstatus',
                        'PK',
                        'STD_YMD',
                        'STD_YM',
                        'TCO_COMPANY_PK',
                        'CCY',
                        'INTERNAL_SELL_RATE',
                        'INTERNAL_BUY_RATE',
                        'TTB_RATE',
                        "TTS_RATE",
                        'TTM_RATE',
                        'TTMP_RATE'
                    ], //type array[]
                    data: this.dataList, //array json          
                }

                const result = await this._dsoCall(dso, "update", false);
                if (result) {
                    this.showNotification("success", this.$t("update_success"), "");
                    this.dataList = result;
                }
            });
        },

        onSelectionChanged({
            selectedRowKeys
        }) {
            this.selectList = selectedRowKeys;
        },
        valueChanged(e, colName, rowIndex) {
            const newValue = e.value ? 'Y' : 'N'
            this.changeValue(newValue, colName, rowIndex, true)
        },

        changeValue(value, key, idx, isModified) {
            this.dataList.map((item, index) => {
                if (index === idx) {
                    this.$set(item, key, value)
                    if (isModified && item.PK && item._rowstatus != 'i') {
                        item._rowstatus = "u"
                    }
                }
            })
        },

        //===========================================================================================================
        //===========================================================================================================
        //check change data
        /* onCellChanging(data)
        {
          this.beforeDataUpdate =  JSON.parse(JSON.stringify(data.oldData));
        }, */
        onChangePeriod() {
            if (this.lstPeriod === "1") {
                this.pickerType = "date"
                this.base_date = this._CurrentDate()
            } else {
                this.pickerType = "month"
                this.base_date = this._CurrentYMD("YM")
            }
        },
        onCellChanged(data) {
            let afterUpdateData = data.data;
            let bCheck = JSON.stringify(this.beforeDataUpdate) === JSON.stringify(afterUpdateData); // check change data

            if (!bCheck) {
                for (let i = 0; i < this.dataList.length; i++) {
                    if (data.data.PK === this.dataList[i].PK && data.data.PK > 0) {
                        this.dataList[i]._rowstatus = "u";
                        break;
                    }
                }
            }

            this.beforeDataUpdate = [];
        },

        //===========================================================================================================
        //===========================================================================================================

    }
}
</script>
