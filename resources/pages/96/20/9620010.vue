<template>
<v-container fluid class="px-0 pt-2" v-resize="onResize">
  <v-row justify="end" cols="12" class="pr-10">

    <v-tooltip bottom>
      <template v-slot:activator="{ on }">
        <v-btn icon tile v-on="on" :color="currentTheme" :disabled="isProcessing" @click="saveObjFunction">
          <v-icon>mdi-content-save-all</v-icon>
        </v-btn>
      </template>
      <span>{{ $t('save') }}</span>
    </v-tooltip>

  </v-row>
  <v-row cols="12">
    <DataGridView ref="gridContainerMaster" :header="[{ dataField: 'SPECGRP_ID', caption: this.$t('id'), width: '150', allowEditing: false },
                    { dataField: 'SPECGRP_NM', caption: this.$t('specgrp_nm'), allowEditing: true },
                    { dataField: 'SPECGRP_LM', caption: this.$t('specgrp_lm'), allowEditing: true },
                    { dataField: 'SPECGRP_FM', caption: this.$t('specgrp_fm'), allowEditing: true }]" sel_procedure="lg_sel_9620010_m" upd_procedure="lg_upd_9620010_m" select_mode="Single" :update_paras="['PK', 'SPECGRP_NM', 'SPECGRP_LM', 'SPECGRP_FM']" :filter_paras="[this.masterPK]" :is_allow_paste="false" :max_height="windowHeight * 0.15" @onSelectionChanged="onSelectionChangedTest" @cellClickData="onCellDbClickMasterGrid" />

  </v-row>

  <v-row justify="end" cols="12" class="pr-10">
    <v-tooltip bottom>
      <template v-slot:activator="{ on }">
        <v-btn icon tile v-on="on" :color="currentTheme" :disabled="isProcessing" @click="addFunction">
          <v-icon>mdi-plus</v-icon>
        </v-btn>
      </template>
      <span>{{ $t('add') }}</span>
    </v-tooltip>
    <v-tooltip bottom>
      <template v-slot:activator="{ on }">
        <v-btn icon tile v-on="on" :color="currentTheme" :disabled="isProcessing" @click="delFunction">
          <v-icon>mdi-delete</v-icon>
        </v-btn>
      </template>
      <span>{{ $t('delect') }}</span>
    </v-tooltip>
    <v-tooltip bottom>
      <template v-slot:activator="{ on }">
        <v-btn icon tile v-on="on" :color="currentTheme" :disabled="isProcessing" @click="saveFunction">
          <v-icon>mdi-content-save-all</v-icon>
        </v-btn>
      </template>
      <span>{{ $t('save') }}</span>

    </v-tooltip>
    <v-tooltip bottom>
      <template v-slot:activator="{ on }">
        <v-btn icon tile v-on="on" :color="currentTheme" :disabled="isProcessing" @click="onExcel">
          <v-icon>mdi-file-excel</v-icon>
        </v-btn>
      </template>
      <span>{{ $t('excel') }}</span>

    </v-tooltip>

  </v-row>

  <v-row cols="12">
    <DataGridView ref="gridContainer" :header="[{ dataField: 'SEQ', caption: this.$t('seq'), width: '100', allowEditing: true },
                    { dataField: 'SPEC_ID', caption: this.$t('spec_id'), allowEditing: false },
                    { dataField: 'SPEC_NM', caption: this.$t('spec_nm'), allowEditing: true },
                    { dataField: 'SPEC_LM', caption: this.$t('spec_lm'), allowEditing: true },
                    { dataField: 'SPEC_FM', caption: this.$t('spec_fm'), allowEditing: true }]" sel_procedure="lg_sel_9620010_d" upd_procedure="lg_upd_9620010_d" :struct_obj="['PK', 'P_PK', 'SEQ', 'SPEC_NM', 'SPEC_LM', 'SPEC_FM']" select_mode="Multiple" :update_paras="['PK', 'P_PK', 'SEQ', 'SPEC_NM', 'SPEC_LM', 'SPEC_FM']" :auto_load="false" :filter_paras="[this.masterPK]" @onSelectionChanged="onSelectionChangedTest" @exporting="excelData" />

  </v-row>
</v-container>
</template>

<script>
import {
  DxTreeList,
  DxSelection,
  DxColumn
} from 'devextreme-vue/tree-list';
import DatePicker from '@/components/control/DatePicker';
import DeleteDialog from '@/components/dialog/DeleteDialog'
import DataGridView from '@/components/control/DataGridView'

import {
  exportDataGrid
} from 'devextreme/excel_exporter';
import saveAs from 'file-saver';
import ExcelJS from 'exceljs';

export default {
  layout: 'default',
  middleware: 'user',
  components: {
    DxTreeList,
    DxSelection,
    DxColumn,
    DeleteDialog,
    'date-picker': DatePicker,
    DynamicDialog: () => import("@/components/dialog/DynamicDialog"),
    DataGridView
  },

  data: () => ({
    lstCompany: null,
    isRendering: false,
    isProcessing: false,
    lstSpecGrp: [],
    selectedRowKeys: null,
    lstSpec: [],
    masterPK: null
  }),

  computed: {
    user() {
      return this.$store.getters["auth/user"]

    }

  },

  created() {
    this.lstCompany = this.user.TCO_COMPANY_PK

  },
  mounted() {

    this.$refs.gridContainerMaster.loadData()
  },

  methods: {
    mounted() {

    },

    saveObjFunction() {
      // this.masterControl(false)
      this.$refs.gridContainerMaster.saveData()
    },

    onCellDbClickMasterGrid(item) {
      this.masterPK = item.PK
      this.$refs.gridContainer.loadData()
    },

    addFunction() {
      if (this.masterPK) {
        this.$refs.gridContainer.addRowStruct({
          PK: "",
          P_PK: this.masterPK,
          SEQ: this.$refs.gridContainer.getDataSource().length + 1,
          SPEC_ID: "",
          SPEC_NM: "",
          SPEC_LM: "",
          SPEC_FM: ""
        });
      }

    },
    delFunction() {
      if (this.masterPK) {
        // this.$refs.gridContainer.exportToExcelDefault()
        this.$refs.gridContainer.deleteRows()

      }

    },

    saveFunction() {
      if (this.masterPK) {
        this.$refs.gridContainer.saveData()
      }
    },

    onSelectionChangedTest(data) {
      console.log(data.selectedRowsData.length)
    },

    onExcel() {
      //test
      this.$refs.gridContainer.exportToExcelDefault()
    },

    excelData(e) {
      const workbook = new ExcelJS.Workbook();
      const worksheet = workbook.addWorksheet('DataList');

      exportDataGrid({
        component: e.component,
        worksheet: worksheet,
        autoFilterEnabled: true,
        customizeCell: function (options) {
          const {
            gridCell,
            excelCell
          } = options;

          if (gridCell.rowType === 'data') {
            if (gridCell.column.dataField === 'Phone') {
              excelCell.value = parseInt(gridCell.value);
              excelCell.numFmt = '[<=9999999]###-####;(###) ###-####';
            }
            if (gridCell.column.dataField === 'number') {
              excelCell.value = parseFloat(gridCell.value);
              excelCell.numFmt = '###,###,###,###.##';
              excelCell.alignment = {
                horizontal: 'right'
              };
            }

            if (gridCell.column.dataField === 'Website') {
              excelCell.value = {
                text: gridCell.value,
                hyperlink: gridCell.value
              };
              excelCell.font = {
                color: {
                  argb: 'FF0000FF'
                },
                underline: true
              };
              excelCell.alignment = {
                horizontal: 'left'
              };
            }
          }

          if (gridCell.rowType === 'header') {
            excelCell.fill = {
              type: 'pattern',
              pattern: 'solid',
              fgColor: {
                argb: '2875DF'
              }
            };

          }

          if (gridCell.rowType === 'group') {
            excelCell.fill = {
              type: 'pattern',
              pattern: 'solid',
              fgColor: {
                argb: 'BEDFE6'
              }
            };
          }
          if (gridCell.rowType === 'totalFooter' && excelCell.value) {
            excelCell.font.italic = true;
          }
        }
      }).then(function (dataGridRange) {
        //   // header
        //   // https://github.com/exceljs/exceljs#rows
        //   const headerRow = worksheet.getRow(2);
        //   headerRow.height = 30;
        //   // https://github.com/exceljs/exceljs#merged-cells
        //   worksheet.mergeCells(2, 1, 2, 8);

        //   // https://github.com/exceljs/exceljs#value-types
        //   headerRow.getCell(1).value = 'Country Area, Population, and GDP Structure';
        //   // https://github.com/exceljs/exceljs#fonts
        //   headerRow.getCell(1).font = { name: 'Segoe UI Light', size: 22 };
        //   // https://github.com/exceljs/exceljs#alignment
        //   headerRow.getCell(1).alignment = { horizontal: 'center' };

        //   // footer
        //   const footerRowIndex = dataGridRange.to.row + 2;
        //   const footerRow = worksheet.getRow(footerRowIndex);
        //   worksheet.mergeCells(footerRowIndex, 1, footerRowIndex, 8);

        //   footerRow.getCell(1).value = 'www.wikipedia.org';
        //   footerRow.getCell(1).font = { color: { argb: 'BFBFBF' }, italic: true };
        //   footerRow.getCell(1).alignment = { horizontal: 'right' };
        // }).then(function() {
        // https://github.com/exceljs/exceljs#writing-xlsx
        workbook.xlsx.writeBuffer().then(function (buffer) {
          saveAs(new Blob([buffer], {
            type: 'application/octet-stream'
          }), 'DataGridView.xlsx');
        });
      });
    }

  }

};
</script>
