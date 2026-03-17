<template>
<v-container fluid v-resize="onResize">
  <v-row class="pt-1" dense>
    <v-col md="4">
      <v-row class="pt-1" dense>
        <v-col md="3">
          <BaseDatePicker v-model="dtFromSearch" start :label="$t('date_from')"></BaseDatePicker>
        </v-col>
        <v-col md="3">
          <BaseDatePicker v-model="dtToSearch" default :label="$t('date_to')"></BaseDatePicker>
        </v-col>
        <v-col md="6">
          <BaseSelect :label="$t('map_status')" v-model="mapStatus" :lstData="mapStatusList" item-text="NAME" item-value="CODE" :text_all="$t('all')" />
        </v-col>
      </v-row>
      <v-row class="pt-1" dense>
        <v-col md="6">
          <BaseInput :label="$t('so_and_po')" v-model="poSearch"></BaseInput>
        </v-col>
        <v-col md="6">
          <BaseInput :label="$t('item')" v-model="itemSearch"></BaseInput>
        </v-col>
      </v-row>
      <v-row class="pt-1" dense>
        <v-col md="6">
          <BaseInput :label="$t('pallet_barcode')" v-model="palletBCSearch"></BaseInput>
        </v-col>
        <v-col md="6" class="d-flex justify-end">
          <BaseButton icon_type="print" :btn_text="$t('print_multiple')" @onclick="onMultiplePrint" />
          <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onSearch" />
        </v-col>
      </v-row>
      <v-row class="pt-1" dense>
        <v-col md="12">
          <DataGridView
            ref="grdPallet03"
            select_mode="Multiple"
            :auto_load="true"
            :max_height="heightGrdDetail"
            @cellClick="onPallet"
            sel_procedure="LG_SEL_MEPD060_TAB04_1_NOCACHE"
            :filter_paras="[this.dtFromSearch, this.dtToSearch, this.poSearch, this.itemSearch, this.palletBCSearch, this.mapStatus]"
            :header="[
              { dataField: 'SEQ', caption: this.$t('seq'), allowEditing: false },
              { dataField: 'ITEM_BC', caption: this.$t('barcode'), allowEditing: false },
              { dataField: 'ITEM_NAME', caption: this.$t('item_name'), allowEditing: false },
              { dataField: 'MAPPED_YN', caption: this.$t('mapped'), allowEditing: false, alignment: 'center' },
              { dataField: 'DEBR_WH_YN', caption: this.$t('debr_wh_yn'), allowEditing: false, alignment: 'center' },
              { dataField: 'FG_WH_YN', caption: this.$t('fg_wh_yn'), allowEditing: false, alignment: 'center' },
              { dataField: 'MAPPED_QTY', caption: this.$t('mapped_qty'), allowEditing: false, dataType: 'number', formatFloat: 0 },
              { dataField: 'QTY', caption: this.$t('qty'), allowEditing: false, dataType: 'number', formatFloat: 0 },
              { dataField: 'DT', caption: this.$t('date'), allowEditing: false, dataType: 'date', format: this.curLang.DATE_FORMAT },
              { dataField: 'PALLET_TYPE', caption: this.$t('pallet_type'), allowEditing: false, alignment: 'center' },
            ]"
          />
        </v-col>
      </v-row>
    </v-col>
    <v-col md="8">
      <v-row class="pt-1" dense>
        <v-col md="12" class="d-flex justify-end">
          <BaseButton icon_type="print" :btn_text="$t('print')" @onclick="onPrint([pallet.PK])" />
        </v-col>
      </v-row>
      <v-row class="pt-1" dense>
        <v-col md="12">
          <table border="1" cellspacing="0" cellspadding="0" style="height: 100%; width: 100%; text-align: center; border-color: rgba(0, 0, 0, 0.5) !important; color: #333 !important">
            <tr style="font-size: 36px; font-weight: bold">
              <td colspan="3">
                {{ pallet.ITEM_NAME }}
              </td>
            </tr>
            <tr style="font-size: 28px; font-weight: bold; background-color: #f6f7cb">
              <td style="width: 33%">
                {{ pallet.BOXES }}
              </td>
              <td>
                {{ pallet.QTY }}
              </td>
              <td style="width: 33%">
                {{ pallet.SEQ }}
              </td>
            </tr>
          </table>
        </v-col>
      </v-row>
      <v-row class="pt-1" dense>
        <v-col md="12">
          <DataGridView
            ref="grdBox03"
            select_mode="Single"
            :auto_load="true"
            :max_height="heightGrdDetail - 25"
            sel_procedure="LG_SEL_MEPD060_TAB04_3_NOCACHE"
            :filter_paras="[this.pallet.PK]"
            :header="[
              { dataField: 'SEQ', caption: this.$t('seq'), allowEditing: false, allowMerge: true },
              { dataField: 'ITEM_BC', caption: this.$t('barcode'), allowEditing: false, allowMerge: true },
              { dataField: 'BC_SEQ', caption: this.$t('seq'), allowEditing: false, allowMerge: true },
              { dataField: 'TOOL', caption: this.$t('tool'), allowEditing: false, allowMerge: true },
              { dataField: 'CAVITY_CODE', caption: this.$t('cav'), allowEditing: false, allowMerge: true },
              { dataField: 'WORK_MON', caption: this.$t('mon'), allowEditing: false, allowMerge: true },
              { dataField: 'WORK_WEEK', caption: this.$t('week'), allowEditing: false, allowMerge: true },
              { dataField: 'QTY', caption: this.$t('qty'), allowEditing: false, allowMerge: true },
            ]"
          />
        </v-col>
      </v-row>
    </v-col>
  </v-row>
  <GwLoading :visible="gwLoading" />
</v-container>
</template>

<script>
import lodash from "lodash"
export default {
  name: "pallet-creation-dialog",
  components: {},

  props: {},

  data: () => ({
    mapStatusList: [
      {
        CODE: "Y",
        NAME: "Yes",
      },
      {
        CODE: "N",
        NAME: "No",
      },
    ],
    dtFromSearch: "",
    dtToSearch: "",
    poSearch: "",
    itemSearch: "",
    palletBCSearch: "",
    mapStatus: "",

    pallet: {
      PK: null,
      ITEM_NAME: "-",
      BOXES: "0 Boxes",
      QTY: "0 Qty",
      SEQ: "Seq 0",
    },
    gwLoading: false,
  }),
  async created() {},

  mounted() {},

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    heightGrdDetail() {
      return this.windowHeight * 0.62;
    },
  },

  methods: {
    async onPrint(palletPKList) {
      if (!palletPKList) return;
      this.gwLoading = true;
      let exceljs = require("@/plugins/exceljs.js");
      if (!!exceljs) {
        exceljs = exceljs.default;
      }
      await exceljs.createWorkbook(this, "report/me/pd/rpt_mepd060_tab04_01.xlsx");
      const _workbook = exceljs.workbook();
      const fristWorksheet = _workbook.getWorksheet(1);

      let _dataPallet = await this._dsoCall({type: "list", selpro: "LG_RPT_MEPD060_TAB04_P_NOCACHE", para: [palletPKList.toString()]}, "select", false);

      for (let i = 0; i < _dataPallet.length; i++) {
        let _worksheet = _workbook.getWorksheet(1);;
        if (i != 0) {
          _worksheet = _workbook.addWorksheet(_dataPallet[i].ITEM_BC);
          _worksheet.model = fristWorksheet.model;
          fristWorksheet.model.merges.forEach(m => {
            _worksheet.mergeCells(m);
          });
        }
        _worksheet.name = _dataPallet[i].ITEM_BC;
      }

      for (let i = 0; i < _dataPallet.length; i++) {
        const _worksheet = _workbook.getWorksheet(i+1);
        exceljs.setWorksheet(i+1);
        let _startRow = 9;

        _worksheet.getRow(1).getCell(1).value = _dataPallet[i].PALLET_TYPE;
        _worksheet.getRow(2).getCell(1).value = _dataPallet[i].MONTH_1;
        _worksheet.getRow(2).getCell(3).value = _dataPallet[i].ITEM_NAME;
        _worksheet.getRow(3).getCell(3).value = _dataPallet[i].BOXES;
        _worksheet.getRow(3).getCell(4).value = _dataPallet[i].QTY;
        _worksheet.getRow(3).getCell(6).value = _dataPallet[i].SEQ;
        _worksheet.getRow(6).getCell(1).value = _dataPallet[i].DT;
        _worksheet.getRow(6).getCell(3).value = _dataPallet[i].ITEM_BC;
        _worksheet.getRow(6).getCell(5).value = _dataPallet[i].LOT_NO;
        _worksheet.getRow(6).getCell(6).value = _dataPallet[i].LOCATION;
        _worksheet.getRow(6).getCell(7).value = _dataPallet[i].CRT_BY;

        exceljs.insertImageBase64(this, this._generateQRCode(_dataPallet[i].ITEM_BC), exceljs.getCellByAddress(this, `H2`));
				
				_worksheet.getRow(5).getCell(12).fill = { type: "pattern", pattern: "solid", fgColor: { argb: _dataPallet[i].COLOR } };
				_worksheet.getRow(5).getCell(11).fill = { type: "pattern", pattern: "solid", fgColor: { argb: _dataPallet[i].COLOR } };
				_worksheet.getRow(5).getCell(10).fill = { type: "pattern", pattern: "solid", fgColor: { argb: _dataPallet[i].COLOR } };
				_worksheet.getRow(5).getCell(9).fill = { type: "pattern", pattern: "solid", fgColor: { argb: _dataPallet[i].COLOR } };
				_worksheet.getRow(5).getCell(8).fill = { type: "pattern", pattern: "solid", fgColor: { argb: _dataPallet[i].COLOR } };
				_worksheet.getRow(5).getCell(7).fill = { type: "pattern", pattern: "solid", fgColor: { argb: _dataPallet[i].COLOR } };
				_worksheet.getRow(5).getCell(6).fill = { type: "pattern", pattern: "solid", fgColor: { argb: _dataPallet[i].COLOR } };
				_worksheet.getRow(5).getCell(5).fill = { type: "pattern", pattern: "solid", fgColor: { argb: _dataPallet[i].COLOR } };
				_worksheet.getRow(5).getCell(4).fill = { type: "pattern", pattern: "solid", fgColor: { argb: _dataPallet[i].COLOR } };
				_worksheet.getRow(5).getCell(3).fill = { type: "pattern", pattern: "solid", fgColor: { argb: _dataPallet[i].COLOR } };
				_worksheet.getRow(5).getCell(2).fill = { type: "pattern", pattern: "solid", fgColor: { argb: _dataPallet[i].COLOR } };
				_worksheet.getRow(5).getCell(1).fill = { type: "pattern", pattern: "solid", fgColor: { argb: _dataPallet[i].COLOR } };
				
				_worksheet.getRow(3).getCell(12).fill = { type: "pattern", pattern: "solid", fgColor: { argb: _dataPallet[i].COLOR } };
				_worksheet.getRow(3).getCell(11).fill = { type: "pattern", pattern: "solid", fgColor: { argb: _dataPallet[i].COLOR } };
				_worksheet.getRow(3).getCell(10).fill = { type: "pattern", pattern: "solid", fgColor: { argb: _dataPallet[i].COLOR } };
				_worksheet.getRow(3).getCell(9).fill = { type: "pattern", pattern: "solid", fgColor: { argb: _dataPallet[i].COLOR } };
				_worksheet.getRow(3).getCell(8).fill = { type: "pattern", pattern: "solid", fgColor: { argb: _dataPallet[i].COLOR } };
				_worksheet.getRow(3).getCell(7).fill = { type: "pattern", pattern: "solid", fgColor: { argb: _dataPallet[i].COLOR } };
				_worksheet.getRow(3).getCell(6).fill = { type: "pattern", pattern: "solid", fgColor: { argb: _dataPallet[i].COLOR } };
				_worksheet.getRow(3).getCell(5).fill = { type: "pattern", pattern: "solid", fgColor: { argb: _dataPallet[i].COLOR } };
				_worksheet.getRow(3).getCell(4).fill = { type: "pattern", pattern: "solid", fgColor: { argb: _dataPallet[i].COLOR } };
				_worksheet.getRow(3).getCell(3).fill = { type: "pattern", pattern: "solid", fgColor: { argb: _dataPallet[i].COLOR } };
				_worksheet.getRow(3).getCell(2).fill = { type: "pattern", pattern: "solid", fgColor: { argb: _dataPallet[i].COLOR } };
				_worksheet.getRow(3).getCell(1).fill = { type: "pattern", pattern: "solid", fgColor: { argb: _dataPallet[i].COLOR } };

				_worksheet.getRow(2).getCell(12).fill = { type: "pattern", pattern: "solid", fgColor: { argb: _dataPallet[i].COLOR } };
				_worksheet.getRow(2).getCell(11).fill = { type: "pattern", pattern: "solid", fgColor: { argb: _dataPallet[i].COLOR } };
				_worksheet.getRow(2).getCell(10).fill = { type: "pattern", pattern: "solid", fgColor: { argb: _dataPallet[i].COLOR } };
				_worksheet.getRow(2).getCell(9).fill = { type: "pattern", pattern: "solid", fgColor: { argb: _dataPallet[i].COLOR } };
				_worksheet.getRow(2).getCell(8).fill = { type: "pattern", pattern: "solid", fgColor: { argb: _dataPallet[i].COLOR } };
				_worksheet.getRow(2).getCell(7).fill = { type: "pattern", pattern: "solid", fgColor: { argb: _dataPallet[i].COLOR } };
				_worksheet.getRow(2).getCell(6).fill = { type: "pattern", pattern: "solid", fgColor: { argb: _dataPallet[i].COLOR } };
				_worksheet.getRow(2).getCell(5).fill = { type: "pattern", pattern: "solid", fgColor: { argb: _dataPallet[i].COLOR } };
				_worksheet.getRow(2).getCell(4).fill = { type: "pattern", pattern: "solid", fgColor: { argb: _dataPallet[i].COLOR } };
				_worksheet.getRow(2).getCell(3).fill = { type: "pattern", pattern: "solid", fgColor: { argb: _dataPallet[i].COLOR } };
				_worksheet.getRow(2).getCell(2).fill = { type: "pattern", pattern: "solid", fgColor: { argb: _dataPallet[i].COLOR } };
				_worksheet.getRow(2).getCell(1).fill = { type: "pattern", pattern: "solid", fgColor: { argb: _dataPallet[i].COLOR } };

        let _dataBox = await this._dsoCall({type: "list", selpro: "LG_RPT_MEPD060_TAB04_B_NOCACHE", para: [palletPKList[i]]}, "select", false);

        if (_dataBox && _dataBox.length > 0) {
          for (let i = 0; i < _dataBox.length; i++) {
            if (i > 0) {
              exceljs.copyRow(_startRow + i, _startRow, "c");
            }
          }
          for (let i = 0; i < _dataBox.length; i++) {
            let _row = _worksheet.getRow(_startRow);
            _row.getCell(1).value = _dataBox[i].SEQ;
            _row.getCell(2).value = _dataBox[i].ITEM_BC;
            _row.getCell(3).value = _dataBox[i].BC_SEQ;
            _row.getCell(4).value = _dataBox[i].TOOL;
            _row.getCell(5).value = _dataBox[i].CAVITY_CODE;
            _row.getCell(6).value = _dataBox[i].WORK_WEEK;
            _row.getCell(8).value = _dataBox[i].WORK_MON;
            _row.getCell(11).value = _dataBox[i].QTY;
            _startRow++;
          }

          _startRow = 9;

          let _start1 = 0, _end1 = 0;
          for (let i = 0; i < _dataBox.length - 1; i++) {
            if(_dataBox[i].ITEM_BC == _dataBox[i + 1].ITEM_BC){
              _start1 = i;
              let _countrow1 = 0;
              for (let j = i; j < _dataBox.length - 1; j++) {
                if(_dataBox[i].ITEM_BC == _dataBox[j + 1].ITEM_BC){
                  _countrow1++;
                }
              }
              _end1 = _start1 + _countrow1;

              _worksheet.mergeCells(_start1 + _startRow, 1, _end1 + _startRow, 1);
              _worksheet.mergeCells(_start1 + _startRow, 2, _end1 + _startRow, 2);
              _worksheet.mergeCells(_start1 + _startRow, 3, _end1 + _startRow, 3);

              if(_start1 != _end1){
                let _start2 = _start1, _end2 = _end1;
                let _countrow2 = 0;
                for (let j = _start2; j < _end2; j++) {
                  _start2 = j - _countrow2;
                  if(_dataBox[i].TOOL == _dataBox[j + 1].TOOL){
                    _countrow2++;
                  }
                }
                _end2 = _start2 + _countrow2;
                _worksheet.mergeCells(_start2 + _startRow, 4, _end2 + _startRow, 4);

                  if(_start2 != _end2){
                  let _start3 = _start2, _end3 = _end2;
                  let _countrow3 = 0;
                  for (let j = _start3; j < _end3; j++) {
                    _start3 = j - _countrow3;
                    if(_dataBox[i].CAVITY_CODE == _dataBox[j + 1].CAVITY_CODE){
                      _countrow3++;
                    }
                  }
                  _end3 = _start3 + _countrow3;
                  _worksheet.mergeCells(_start3 + _startRow, 5, _end3 + _startRow, 5);

                  if(_start3 != _end3){
                    let _start4 = _start3, _end4 = _end3;
                    let _countrow3 = 0;
                    for (let j = _start4; j < _end4; j++) {
                      _start4 = j - _countrow3;
                      if(_dataBox[i].WORK_WEEK == _dataBox[j + 1].WORK_WEEK){
                        _countrow3++;
                      }
                    }
                    _end4 = _start4 + _countrow3;
                    _worksheet.mergeCells(_start4 + _startRow, 6, _end4 + _startRow, 6);

                    if(_start4 != _end4){
                      let _start5 = _start4, _end5 = _end4;
                      let _countrow3 = 0;
                      for (let j = _start5; j < _end5; j++) {
                        _start5 = j - _countrow3;
                        if(_dataBox[i].WORK_MON == _dataBox[j + 1].WORK_MON){
                          _countrow3++;
                        }
                      }
                      _end5 = _start5 + _countrow3;
                      _worksheet.getRow(_start5 + _startRow).getCell(7).value = _worksheet.getRow(_start5 + _startRow).getCell(8).value;
                      _worksheet.mergeCells(_start5 + _startRow, 7, _end5 + _startRow, 9);
                    }
                  }
                }
              }
              i = _end1;
            }
          }
        }
      }
      await exceljs.dowloadWorkbook(this, "rpt_mepd060_tab04_01_" + this.user.USER_ID + ".xlsx");
      this.gwLoading = false;
    },
    async onMultiplePrint() {
      let pkList = [];
      for (let i = 0; i < this.$refs.grdPallet03.selectedDatas.length; i++) {
        pkList.push(this.$refs.grdPallet03.selectedDatas[i].PK);
      }
      if(pkList.length) await this.onPrint(pkList);
    },

    async onPallet(row) {
      if (this.$refs.grdPallet03.selectedDatas.length == 1 && row.data.PK != this.pallet.PK) {
        await this._dsoCall({ type: "process", updpro: "LG_SEL_MEPD060_TAB04_2_NOCACHE", para: [this.$refs.grdPallet03.selectedDatas[0].PK] }, "update", false).then((res) => {
          if (res.length) {
            this.pallet = res[0];
            this.$refs.grdBox03.loadData();
          }
        });
      } else {
        this.pallet.PK = null;
        this.pallet.ITEM_NAME = "-";
        this.pallet.BOXES = "0 Boxes";
        this.pallet.QTY = "0 Qty";
        this.pallet.SEQ = "Seq 0";
        this.$refs.grdBox03.Clear();
      }
    },

    onSearch() {
      this.$refs.grdPallet03.loadData();
    },
  },
};
</script>
