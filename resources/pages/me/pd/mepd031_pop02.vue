<template>
  <v-dialog id="pallet-creation-dialog" max-width="1700" v-model="dialogIsShow">
    <v-card>
      <v-card-title class="headline primary-gradient white--text py-2">
        <span>{{ $t("pallet_creation") }}</span>
        <v-spacer></v-spacer>
        <v-icon dark @click="dialogIsShow = false">mdi-close-thick</v-icon>
      </v-card-title>
      <v-container fluid>
        <v-row dense>
          <v-col md="12">
            <v-row class="pt-1" dense>
              <v-col md="2">
                <BaseInput :label="$t('pallet_no')" v-model="palletNoS" @keyPressEnter="onSearchPallet" :placeholder="$t('doubleclick_to_get_pallet')" @dblClick="$refs.refPalletDialog.dialogIsShow = true;">
                  <template v-slot:append>
                    <div class="d-flex">
                      <BaseIcon icon_size icon_type="popup" @click="$refs.refPalletDialog.dialogIsShow = true;" />
                    </div>
                  </template>
                </BaseInput>
              </v-col>
              <v-col md="1" class="d-flex justify-start">
                <BaseButton icon_type="search" @onclick="onSearchPallet" />
              </v-col>
              <v-col md="5">
                <v-text-field ref="barcode" v-model="scanBC" autofocus @keypress.enter="onScan" dense :hide-details="true" :outlined="false" :clearable="true" :label="$t('scan_box_no')" />
              </v-col>
              <v-col md="1" class="d-flex justify-start">
                <BaseButton icon_type="set" :btn_text="$t('input')" @onclick="onScan" />
              </v-col>
              <v-col md="3" class="d-flex justify-end">
                <BaseButton icon_type="process" :btn_text="$t('create_pallet')" @onclick="onCreatePallet" />
                <BaseButton icon_type="cancel" :btn_text="$t('cancel_pallet')" @onclick="$refs.refCancelPalletConfirm.dialogIsShow = true;" />
                <BaseButton icon_type="print" :btn_text="$t('print_pallet')" @onclick="onPrintPallet" />
              </v-col>
            </v-row>
            <v-row class="pt-3" dense>
              <v-col md="12">
                <table border="1" cellspacing="0" cellspadding="0" style="height: 100%; width: 100%; text-align: center; border-color: rgba(0, 0, 0, 0.5) !important; color: #333 !important;">
                  <tr>
                    <td colspan="3" style="font-size: 36px; font-weight: bold;">
                      {{ itemNameP }}
                    </td>
                    <td rowspan="2">
                      <div style="width: 150px; height: 150px;">
                        <BaseQRCode height="150" width="150" :value="palletNoP" v-show="palletNoP" />
                      </div>
                    </td>
                  </tr>
                  <tr style="text-align: center; font-size: 26px; font-weight: bold;">
                    <td style="width: 33%;">
                      {{ numBoxP + " " + $t("box") }}
                    </td>
                    <td style="width: 33%;">
                      {{ qtyBoxP + " " + $t("qty") }}
                    </td>
                    <td style="width: 33%;">
                      {{ revisionNoP }}
                    </td>
                  </tr>
                </table>
              </v-col>
            </v-row>
            <v-row class="pt-1" dense>
              <v-col md="12">
                <DataGridView
                  ref="grdPallet"                   
                  select_mode="Single"
                  :auto_load="true"
                  :max_height="57"
                  @cellDblClick="onCellDblClick"   
                  @setDataSource="onAfterLoadPallet"
                  sel_procedure="LG_SEL_MEPD030_POP2_P_NOCACHE"
                  :filter_paras="[this.workProcess, this.workDate, this.empPKP, this.palletPKP]"
                  :header="[
                    {dataField: 'WORK_PROCESS',caption: this.$t('work_proc'), allowEditing: false, alignment: 'center', width: 410, lookup: {dataSource: workProcessList, displayExpr: 'TEXT', valueExpr: 'PK', }, },       
                    {dataField: 'WORK_DATE',caption: this.$t('work_date'), allowEditing: false, alignment: 'center', width: 410, dataType: 'date', format: this.curLang.DATE_FORMAT, },       
                    {dataField: 'PALLET_NO',caption: this.$t('pallet_no'), allowEditing: false, alignment: 'center', width: 410, },   
                    {dataField: 'CRT_BY',caption: this.$t('creator'), allowEditing: false, alignment: 'center', width: 410, },     
                  ]"
                />
              </v-col>
            </v-row>
            <v-row class="pt-1" dense>
              <v-col md="12" class="d-flex justify-end">
                <BaseButton icon_type="delete" :btn_text="$t('delete_box')" @onclick="$refs.refDeleteBoxConfirm.dialogIsShow = true;" />
                <BaseButton icon_type="save" :btn_text="$t('save_box')" @onclick="onSaveBox" :disabled="this.isShowSaveBox" />
              </v-col>
            </v-row>
            <v-row class="pt-1" dense>
              <v-col md="12">
                <DataGridView
                  ref="grdBox"          
                  select_mode="MultipleHideBox"
                  :auto_load="true"
                  :max_height="410"      
                  @setDataSource="onAfterLoadBox"
                  sel_procedure="LG_SEL_MEPD030_POP2_B_NOCACHE"
                  upd_procedure="LG_UPD_MEPD030_POP2_B_NOCACHE"
                  :filter_paras="[this.palletPKP]" 
                  :update_paras="[
                    'PK',
                    'TLG_PA_PACKAGES_PK',
                  ]"                  
                  :header="[
                    {dataField: 'SEQ',caption: this.$t('box_seq'), allowEditing: false, alignment: 'center', width: 410, },
                    {dataField: 'BARCODE_NO',caption: this.$t('box_no'), allowEditing: false, alignment: 'center', width: 410, },
                    {dataField: 'GOOD_QTY',caption: this.$t('qty'), allowEditing: false, alignment: 'center', width: 410, dataType: 'number', formatFloat: 0, },
                    {dataField: 'CAVITY_CODE',caption: this.$t('cav'), allowEditing: false, alignment: 'center', width: 410, },
                  ]"
                />
              </v-col>
            </v-row>
          </v-col>
        </v-row>
        <v-sheet id="printHTML" ref="printHTML" class="d-none">
        <div>
          <table
            border="0"
            cellspacing="0"
            cellspadding="0"
            style="height: 100%; width: 100%; margin-bottom: 16px"
            v-for="(item, idx) in printHTMLList"
            :key="idx"
          >
            <tr height="5%">
              <td colspan="10">
                <table
                  border="1"
                  cellspacing="0"
                  cellspadding="0"
                  style="table-layout: fixed; height: 100%; width: 100%"
                >
                  <tr>
										<td colspan="9" :style="`background-color:${item.BACKGROUND_COLOR1};color:${item.TEXT_COLOR1}`">
                     <div style="display: flex; align-items: center;justify-content: center;height: 100%;width: 100%;text-align: center;">
												{{item.ITEM_NAME}}
											</div>
										</td>
                    <td colspan="3" rowspan="2">
                      <div
                        style="display: flex; align-items: center;justify-content: center;height: 100%;width: 100%;text-align: center;"
                      > <BaseQRCode  :height= "100" :width= "100" :value="item.PALLET_NO" /></div>
                    </td>
                  </tr>
                  <tr>
                    <td colspan="3">
                      <div
                        style="display: flex; align-items: center;justify-content: center;height: 100%;width: 100%;text-align: center;"
                      >{{item.BOX + " " + $t("box") }} </div>
                    </td>
                    <td colspan="3">
                      <div
                        style="display: flex; align-items: center;justify-content: center;height: 100%;width: 100%;text-align: center;"
                      >{{item.QTY + " " + $t("qty") }}</div>
                    </td>
                    <td colspan="3">
                      <div
                        style="display: flex; align-items: center;justify-content: center;height: 100%;width: 100%;text-align: center;"
                      >{{item.REVISION_NO}}</div>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
            <tr height="5%">
              <td colspan="10">
                <table
                  border="1"
                  cellspacing="0"
                  cellspadding="0"
                  style="table-layout: fixed; height: 100%; width: 100%"
                >
                  <tr :style="`background-color:${item.BACKGROUND_COLOR2};color:${item.TEXT_COLOR2}`" height="33%">
                    <td colspan="3" rowspan="1">
                      <div
                        style="display: flex; align-items: center;justify-content: center;height: 100%;width: 100%;text-align: center;"
                      >Date</div>
                    </td>
                    <td colspan="3" rowspan="1">
                      <div
                        style="display: flex; align-items: center;justify-content: center;height: 100%;width: 100%;text-align: center;"
                      >Pallet No</div>
                    </td>
                    <td colspan="6" rowspan="1">
                      <div
                        style="display: flex; align-items: center;justify-content: center;height: 100%;width: 100%;text-align: center;"
                      >Creater</div>
                    </td>
                  </tr>
                  <tr>
                    <td colspan="3">
                      <div
                        style="display: flex; align-items: center;justify-content: center;height: 100%;width: 100%;text-align: center;"
                      >{{item.WORK_DATE}}</div>
                    </td>
                    <td colspan="3">
                      <div
                        style="display: flex; align-items: center;justify-content: center;height: 100%;width: 100%;text-align: center;"
                      >{{item.PALLET_NO}}</div>
                    </td>
                    <td colspan="6">
                      <div
                        style="display: flex; align-items: center;justify-content: center;height: 100%;width: 100%;text-align: center;"
                      >{{item.CRT_BY}}</div>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
            <tr height="60%">
              <td colspan="10">
                <table
                  border="1"
                  cellspacing="0"
                  cellspadding="0"
                  style="table-layout: fixed; height: 100%; width: 100%"
                >
                  <tr :style="`background-color:${item.BACKGROUND_COLOR2};color:${item.TEXT_COLOR2}`">
                    <td colspan="2" rowspan="1">
                      <div
                        style="display: flex; align-items: center;justify-content: center;height: 100%;width: 100%;text-align: center;"
                      >
                        Box seq
                      </div>
                    </td>
            				<td colspan="2" rowspan="1">
                      <div
                        style="display: flex; align-items: center;justify-content: center;height: 100%;width: 100%;text-align: center;"
                      >
                        Box no
                      </div>
                    </td>
                    <td colspan="2" rowspan="1">
                      <div
                        style="display: flex; align-items: center;justify-content: center;height: 100%;width: 100%;text-align: center;"
                      >
                        Qty
                      </div>
                    </td>
                    <td colspan="2" rowspan="1">
                      <div
                        style="display: flex; align-items: center;justify-content: center;height: 100%;width: 100%;text-align: center;"
                      >
                        Cav
                      </div>
                    </td>
                  </tr>
                  <tr
                    v-for="(items, idx) in printPerPageDetail"
                    :key="idx">
                    <td colspan="2" >
                      <div
                        style="display: flex; align-items: center;justify-content: center;height: 100%;width: 100%;text-align: center;font-size: 12px;"
                      >{{items.SEQ}}
                      &nbsp;</div>
                    </td>
                      <td colspan="2" >
                      <div
                        style="display: flex; align-items: center;justify-content: center;height: 100%;width: 100%;text-align: center;font-size: 12px;"
                      >
                        {{items.BARCODE_NO}}
                      &nbsp;</div>
                    </td>
                    <td colspan="2" >
                      <div
                        style="display: flex; align-items: center;justify-content: center;height: 100%;width: 100%;text-align: center;font-size: 12px;"
                      >
                      {{items.GOOD_QTY}}
                      &nbsp;</div>
                    </td>
                    <td colspan="2" >
                      <div
                        style="display: flex; align-items: center;justify-content: center;height: 100%;width: 100%;text-align: center;font-size: 12px;"
                      >
                      {{items.CAVITY_CODE}}
                      &nbsp;</div>
                    </td>
                  </tr>
                
                </table>
              </td>
            </tr>
            <tr height="8%">
              <td colspan="10">
                <table
                  border="1"
                  cellspacing="0"
                  cellspadding="0"
                  style="table-layout: fixed; height: 100%; width: 100%"
                >
                  <tr :style="`background-color:${item.BACKGROUND_COLOR3};color:${item.TEXT_COLOR3}`" > 
                    <td colspan="1"  rowspan="3" height="33%">
                      <div
                        style="display: flex; align-items: center;justify-content: center;height: 100%;width: 100%;text-align: center;"
                      >
                        QC Sign
                      </div>
                    </td>
                    <td colspan="2" rowspan="1">
                      <div
                        style="display: flex; align-items: center;justify-content: center;height: 100%;width: 100%;text-align: center;"
                      >
                        Cast
                      </div>
                    </td>
                    <td colspan="2" rowspan="1"> 
                      <div
                        style="display: flex; align-items: center;justify-content: center;height: 100%;width: 100%;text-align: center;"
                      >
                        Trim
                      </div>
                    </td>
                    <td colspan="2" rowspan="1">
                      <div
                        style="display: flex; align-items: center;justify-content: center;height: 100%;width: 100%;text-align: center;"
                      >
                        Shot
                      </div>
                    </td>
                    <td colspan="2" rowspan="1">
                      <div
                        style="display: flex; align-items: center;justify-content: center;height: 100%;width: 100%;text-align: center;"
                      >
                        Debr
                      </div>
                    </td>
                    <td colspan="2" rowspan="1">
                      <div
                        style="display: flex; align-items: center;justify-content: center;height: 100%;width: 100%;text-align: center;"
                      >
                        Mach
                      </div>
                    </td>
                    <td colspan="2" rowspan="1">
                      <div
                        style="display: flex; align-items: center;justify-content: center;height: 100%;width: 100%;text-align: center;"
                      >
                        Leak
                      </div>
                    </td>
                    <td colspan="2" rowspan="1">
                      <div
                        style="display: flex; align-items: center;justify-content: center;height: 100%;width: 100%;text-align: center;"
                      >
                        Trim2
                      </div>
                    </td>
                  </tr>

                  <tr>
                    <td colspan="2" rowspan="2">
                      <div
                        style="display: flex; align-items: center;justify-content: center;height: 100%;width: 100%;text-align: center;"
                      ></div>
                    </td>
                    <td colspan="2" rowspan="2">
                      <div
                        style="display: flex; align-items: center;justify-content: center;height: 100%;width: 100%;text-align: center;"
                      ></div>
                    </td>
                    <td colspan="2" rowspan="2">
                      <div
                        style="display: flex; align-items: center;justify-content: center;height: 100%;width: 100%;text-align: center;"
                      ></div>
                    </td>
                    <td colspan="2" rowspan="2">
                      <div
                        style="display: flex; align-items: center;justify-content: center;height: 100%;width: 100%;text-align: center;"
                      ></div>
                    </td>
                    <td colspan="2" rowspan="2">
                      <div
                        style="display: flex; align-items: center;justify-content: center;height: 100%;width: 100%;text-align: center;"
                      ></div>
                    </td>
                    <td colspan="2" rowspan="2">
                      <div
                        style="display: flex; align-items: center;justify-content: center;height: 100%;width: 100%;text-align: center;"
                      ></div>
                    </td>
                    <td colspan="2" rowspan="2">
                      <div
                        style="display: flex; align-items: center;justify-content: center;height: 100%;width: 100%;text-align: center;"
                      ></div>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
            <tr height="12%">
              <td colspan="10">
                <table border="1" cellspacing="0" cellspadding="0" style="table-layout: fixed; height: 100%; width: 100%">
                  <tr>
                    <td colspan="1" :style="`background-color:${item.BACKGROUND_COLOR3};color:${item.TEXT_COLOR3}`">
                      <div
                        style="display: flex; align-items: center;justify-content: center;height: 100%;width: 100%;text-align: center;"
                      >
                        Remark
                      </div>
                    </td>
                    <td colspan="14">
                      <div
                        style="display: flex; align-items: center;justify-content: center;height: 100%;width: 100%;text-align: center;"
                      ></div>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
          </table>
        </div>
        </v-sheet>
        <CancelPalletConfirmDialog ref="refCancelPalletConfirm" :dialogInfo="[$t('do_you_want_cancel_pallet'),'warning']" @onConfirm="onCancelPallet()" />
        <DeleteBoxConfirmDialog ref="refDeleteBoxConfirm" :dialogInfo="[$t('do_you_want_delete_box'),'warning']" @onConfirm="onDeleteBox()" />
        <EmployeeDialog ref="refEmployeeDialog" @callBackData="callBackEmployee" :multiSelectMode="false" />
        <PalletDialog ref="refPalletDialog" @callBackData="callBackPallet" />
      </v-container>
    </v-card>
  </v-dialog>
</template>

<script>
export default {
  name: "pallet-creation-dialog",
  components: {
    CancelPalletConfirmDialog: () => import("@/components/dialog/ConfirmDialog"),
    DeleteBoxConfirmDialog: () => import("@/components/dialog/ConfirmDialog"),
    EmployeeDialog: () => import("@/components/dialog/EmployeeDialog"),
    PalletDialog: () => import("@/pages/me/pd/mepd030_pop03"),
  },

  props: {},

  data: () => ({
    dialogIsShow: false,

    isShowSaveBox: false,

    palletNoS: null,
    
    workProcessList: [],
    workProcess: null,
    workDate: null,
    scanBC: null,

    palletPKP: null,
    palletNoP: null,
    itemNameP: "-",
    itemPKP: null,
    numBoxP: 0,
    qtyBoxP: 0,
    revisionNoP: null,
    empPKP: null,

    printHTMLList: [],
    printHTMLListDetail: []
  }),
  async created() {
    await this.onHaveData();
  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    printPerPageDetail() {
     // console.log("printHTMLListDetail",this.printHTMLListDetail)
      for (let i = this.printHTMLListDetail.length; i < 36; i++) {
        this.printHTMLListDetail.push({})
      }
      return this.printHTMLListDetail;
    },
    printHTMLContent() {
      return this.$refs.printHTML.$el.innerHTML;
    },
  },

  watch: {
    dialogIsShow(val) {
      if (val) {
        this.onLoad();
      }
      else{
        this.callBackData();
      }
    },
  },

  methods: {
    async onLoad() {
      try
      {
        setTimeout(() => {
          this.$nextTick(async () => {
            if(this.palletPKP){
              this.onHaveData();
            }
            else{
              this.onNoData();
            }
          });
        }, 100);
      }catch(e) {
      }
    },

    async onHaveData() {
      this.palletNoS = null;
      this.empPKP = this.user.THR_ABEMP_PK;
      this.onPallet();
      this.onBox();
    },
    
    async onNoData() {
      this.palletNoS = null;
      this.palletPKP = null;
      this.palletNoP = null;
      this.itemNameP = "-";
      this.itemPKP = null;
      this.numBoxP = 0;
      this.qtyBoxP = 0;
      this.revisionNoP = null;
      this.empPKP = this.user.THR_ABEMP_PK;
      this.$refs.grdBox.Clear();
      this.onPallet();
    },

    async onSearchPallet(){
      await this._dsoCall({type: "process", updpro: "LG_SEL_MEPD030_POP2_S_NOCACHE", para: [this.palletNoS]}, "update", false).then((res) => {
        if(res.length){
          this.palletPKP = res[0].TLG_PA_PACKAGES_PK;
          this.onPallet();
          this.onBox();
        }
        else{
          this.showNotification("danger", this.$t("pallet_not_found"));
        }
      });
    },

    async onPallet() {
      this.$refs.grdPallet.loadData();
      this.scanBC = null;
      this.$refs.barcode.focus();
    },

    onAfterLoadPallet(){
      var dataGrdPallet = this.$refs.grdPallet.getDataSource();
      if(dataGrdPallet.length){
        this.itemNameP = dataGrdPallet[0].ITEM_NAME ? dataGrdPallet[0].ITEM_NAME : "-";
        this.palletNoP = dataGrdPallet[0].PALLET_NO;
        this.palletNoP = dataGrdPallet[0].PALLET_NO;
        this.itemPKP = dataGrdPallet[0].TLG_IT_ITEM_PK;
        this.revisionNoP = dataGrdPallet[0].REVISION_NO;
        this.empPKP = dataGrdPallet[0].CHARGER_PK;
        this.numBoxP = this.$refs.grdBox.getDataSource().length;
      }
    },

    onCellDblClick(row){
      if (row.column.dataField === "CRT_BY") {
        this.$refs.refEmployeeDialog.dialogIsShow = true;
      }
    },

    async onBox() {
      this.$refs.grdBox.loadData();
      this.scanBC = null;
      this.$refs.barcode.focus();
    },

    onAfterLoadBox(){
      var dataGrdBox = this.$refs.grdBox.getDataSource();
      if(dataGrdBox.length){
        var sumGoodQty = 0;
        for (let i = 0; i < dataGrdBox.length; i++) {
          sumGoodQty += parseInt(dataGrdBox[i].GOOD_QTY);
        }
        this.qtyBoxP = new Intl.NumberFormat().format(sumGoodQty);
        this.onPallet();
      }
    },

    async onScan(){
      await this._dsoCall({type: "process", updpro: "LG_PRO_MEPD030_POP2_SCAN", para: [this.palletPKP, this.workProcess, this.scanBC]}, "update", false).then((res) => {
        var valid = "Y";
        if(res.length){
          var dataGrdBox = this.$refs.grdBox.getDataSource();
          for (let i = 0; i < dataGrdBox.length; i++) {
            if(res[0].TLG_IT_ITEM_PK != dataGrdBox[i].TLG_IT_ITEM_PK){
              valid = "N";
              this.showNotification("danger", this.$t("box_no_has_inconsistent_item"));
              this.scanBC = null;
              this.$refs.barcode.focus();
              return;
            }
            else if(res[0].PK == dataGrdBox[i].PK){
              valid = "N";
              this.showNotification("danger", this.$t("box_no_has_been_scanned_before"));
              this.scanBC = null;
              this.$refs.barcode.focus();
              return;
            }
          }
          
          if(res[0].REVISION_NO != this.revisionNoP && (this.revisionNoP != null || this.$refs.grdBox.getDataSource().length > 0)){
            valid = "N";
            this.showNotification("danger", this.$t("box_no_has_inconsistent_revision"));
            this.scanBC = null;
            this.$refs.barcode.focus();
            return;
          }
          
          if(res[0].BOX_OF_PALLET == dataGrdBox.length){
            valid = "N";
            this.showNotification("danger", this.$t("limited_of_the_box") + " (" + res[0].BOX_OF_PALLET + ")");
            this.scanBC = null;
            this.$refs.barcode.focus();
            return;
          }

          if(valid == "Y"){
            this.$refs.grdBox.addRowStruct({
              PK: res[0].PK,
              SEQ: dataGrdBox.length + 1,
              BARCODE_NO: res[0].BARCODE_NO,
              GOOD_QTY: res[0].GOOD_QTY,
              CAVITY_CODE: res[0].CAVITY_CODE,
              TLG_IT_ITEM_PK: res[0].TLG_IT_ITEM_PK,
              ITEM_CODE: res[0].ITEM_CODE,
              ITEM_NAME: res[0].ITEM_NAME,
              TLG_PA_PACKAGES_PK: this.palletPKP,
            });
            
            var sumGoodQty = 0;

            for (let i = 0; i < dataGrdBox.length; i++) {
              sumGoodQty += parseInt(dataGrdBox[i].GOOD_QTY);
            }

            this.itemNameP = res[0].ITEM_NAME;
            this.numBoxP = dataGrdBox.length;
            this.qtyBoxP = new Intl.NumberFormat().format(sumGoodQty);
            this.itemPKP = res[0].TLG_IT_ITEM_PK;
            this.revisionNoP = res[0].REVISION_NO;
          }
        }
        else{
          this.showNotification("danger", this.$t("box_no_does_not_exist_or_has_been_scanned"));
        }
      });
      this.scanBC = null;
      this.$refs.barcode.focus();
    },

    async onCreatePallet(){
      if(!this.palletNoP && this.$refs.grdBox.getDataSource().length){
        let selectedData = this.$refs.grdBox.getDataSource();

        let lstPK = selectedData.map(q => {
          return q["PK"];
        }).join('/');

        await this._dsoCall({type: "process", updpro: "LG_PRO_MEPD030_POP2_P_V2_NOCACHE", para: [lstPK, this.empPKP]}, "update", false).then((res) => {
          this.palletPKP = res[0].PALLET_PK;
          this.palletNoP = res[0].PALLET_NO;
          // var dataGrdBox = this.$refs.grdBox.getDataSource();
          // for (let i = 0; i < dataGrdBox.length; i++) {
          //   dataGrdBox[i].TLG_PA_PACKAGES_PK = this.palletPKP;
          // }
          this.$refs.grdBox.loadData();
        });
      }
      else{
        this.showNotification("danger", this.$t("can_not_create_new_pallet"));
      }
      this.scanBC = null;
      this.$refs.barcode.focus();
    },

    async onCancelPallet(){
      if(this.palletPKP){
        await this._dsoCall({type: "process", updpro: "LG_DEL_MEPD030_POP2_P_NOCACHE", para: [this.palletPKP]}, "update", false).then((res) => {
          this.onNoData();
        });
      }
      else{
        this.showNotification("danger", this.$t("can_not_cancel_pallet"));
      }
      this.scanBC = null;
      this.$refs.barcode.focus();
    },

    async onPrintPallet() {
     
      if (!this.palletPKP) {
        this.showNotification("warning", this.$t("could_not_find_pallet_to_print"));
        this.scanBC = null;
        this.$refs.barcode.focus();
        return;
      }

			const dso = {
        type: "list",
        selpro: "LG_RPT_MEPD030_POP2_P_NOCACHE",
				para: [this.palletPKP]
      };
			const res = await this._dsoCall(dso, "select", false);
      this.printHTMLList = res ? [...res] : [];

      	const dso2 = {
        type: "list",
        selpro: "LG_RPT_MEPD030_POP2_B_NOCACHE",//
        para: [this.palletPKP]
      };
      // console.log("printHTMLListDetail",this.printHTMLListDetail)
      //this.printHTMLListDetail=[]
			const res2 = await this._dsoCall(dso2, "select", false);
      this.printHTMLListDetail = res2 ? [...res2] : [];
      
      var cont = null;
      
      this.$nextTick(()=>{
       // console.log("vô đây",this.$refs.printHTML.$el.innerHTML)
        cont = window.open('', '', 'height=500, width=500');
        cont.document.write('<html>');
        cont.document.write('<body>');
        cont.document.write(this.$refs.printHTML.$el.innerHTML);
        cont.document.write('</body></html>');
        cont.document.close();

      })
      await new Promise((resolve) => {setTimeout(resolve, 1000)});
      if(cont){
        cont.print();
        cont.window.close();
      }
      this.scanBC = null;
      this.$refs.barcode.focus();
    },

    async onDeleteBox() {
      var dataGrdBox = this.$refs.grdBox.getDataSource();
      if(dataGrdBox.length <= 1){

      }
      this.$refs.grdBox.deleteRows();
      var sumGoodQty = 0;
      for (let i = 0; i < dataGrdBox.length; i++) {
        sumGoodQty += parseInt(dataGrdBox[i].GOOD_QTY);
      }
      this.qtyBoxP = new Intl.NumberFormat().format(sumGoodQty);
      this.scanBC = null;
      this.$refs.barcode.focus();
    },

    async onSaveBox() {
      
      if(this.palletPKP){
        this.isShowSaveBox = true;
        //this.$refs.grdBox.saveData();
        let selectedData = this.$refs.grdBox.getDataSource();
        var lstDelPK = "";
        var lstInsPK = "";
        for (var i = 0; i < selectedData.length; i++)
        {
          if (selectedData[i]._rowstatus == "d")
          {
            lstDelPK = lstDelPK + (lstDelPK == ""? "":"/") + selectedData[i].PK;
          }
          if (selectedData[i]._rowstatus == "i")
          {
            lstInsPK = lstInsPK + (lstInsPK == ""? "":"/") + selectedData[i].PK;
          }
        }
        if (lstDelPK != "" || lstInsPK != "")
        {          
          const dso = {
            type: "process",
            updpro: "LG_PRO_MEPD030_POP2_BOX_UPDATE_V2",
            para: [lstDelPK, lstInsPK,this.palletPKP],
          };
          let row = await this._dsoCall(dso, "update", false);
          if (row) {
            this.showNotification("success", "Information", this.$t("success")); 
            this.$refs.grdBox.loadData();    
            this.isShowSaveBox = false; 
          }
        }
        {
          this.isShowSaveBox = false;
        }

      }
      else{
        this.showNotification("danger", this.$t("can_not_save_box"));
      }
      this.scanBC = null;
      this.$refs.barcode.focus();
    },


    callBackEmployee(data){
      this.empPKP = data.PK;
      this.$refs.grdPallet.dataList[0].CHARGER_PK = data.PK;
      this.$refs.grdPallet.dataList[0].CRT_BY = data.FULL_NAME;
    },

    callBackPallet(data){
      this.palletNoS = data.PALLET_NO;
      this.onSearchPallet();
    },

    callBackData() {
      this.$emit("callBackData");
    },
  },
};
</script>